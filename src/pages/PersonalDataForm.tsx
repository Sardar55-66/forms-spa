import { useEffect } from 'react';
import type React from 'react';
// используем react-bootstrap для быстрой вёрстки форм
import Form from 'react-bootstrap/Form';
// используем formik для управления формами и валидации
import { useFormik } from 'formik';
import { z } from 'zod';
// используем zustand для глобального состояния между шагами
import { usePersonalDataFormStore } from '../state/personalDataForm';
// маска для телефона 0xxx xxx xxx
import { useMask } from '@react-input/mask';
import { zodErrorsToFormik } from '../utils/zodToFormik';
import { RequiredIndicator } from '../components/RequiredIndicator';

const nameRegex = /^[A-Za-zА-Яа-яЁё\s-]+$/;
const phoneRegex = /^0\d{3}\s\d{3}\s\d{3}$/;
const schema = z.object({
  phone: z.string().regex(phoneRegex, 'Введите телефон в формате 0XXX XXX XXX'),
  firstName: z.string().min(1, 'Введите имя').regex(nameRegex, 'Только буквы, пробел и дефис'),
  lastName: z.string().min(1, 'Введите фамилию').regex(nameRegex, 'Только буквы, пробел и дефис'),
  gender: z
    .string()
    .min(1, 'Выберите пол')
    .refine((v) => v === 'male' || v === 'female', { message: 'Выберите пол' }),
});

type PersonalFormValues = z.infer<typeof schema>;


const nameCharsOnly = (v: string) => v.replace(/[^A-Za-zА-Яа-яЁё\s-]/g, '');

function PersonalDataForm() {
  const { phone, firstName, lastName, gender, setPhone, setFirstName, setLastName, setGender } =
    usePersonalDataFormStore();

  const formik = useFormik<PersonalFormValues>({
    initialValues: {
      phone: phone || '',
      firstName: firstName || '',
      lastName: lastName || '',
      gender: gender || '',
    },
    enableReinitialize: true,
    validate: (values) => {
      const result = schema.safeParse(values);
      if (result.success) return {};
      return zodErrorsToFormik<PersonalFormValues>(result.error);
    },
    validateOnChange: true,
    onSubmit: () => {},
  });

  const phoneRef = useMask({ mask: '0___ ___ ___', replacement: { _: /\d/ }, showMask: false });

  useEffect(() => {
    setPhone(formik.values.phone);
    setFirstName(formik.values.firstName);
    setLastName(formik.values.lastName);
    setGender(formik.values.gender);
  }, [formik.values, setPhone, setFirstName, setLastName, setGender]);

  useEffect(() => {
    const handler = async () => {
      const errs = await formik.validateForm();
      if (Object.keys(errs).length === 0) {
        window.dispatchEvent(new Event('next-allowed'));
      } else {
        formik.setTouched({ phone: true, firstName: true, lastName: true, gender: true });
      }
    };
    window.addEventListener('request-next', handler);
    return () => window.removeEventListener('request-next', handler);
  }, [formik.validateForm, formik.setTouched]);

  return (
    <Form noValidate onSubmit={formik.handleSubmit}>
      <Form.Group className="mb-3" controlId="phone">
        <h2 className="mb-4 text-center">Личные данные</h2>
        <Form.Label>Телефон<RequiredIndicator /></Form.Label>
        <Form.Control
          ref={(node) => {
            (phoneRef as React.MutableRefObject<HTMLInputElement | null>).current = node;
          }}
          type="tel"
          inputMode="numeric"
          placeholder="0XXX XXX XXX"
          name="phone"
          value={formik.values.phone}
          onChange={(e) => {
            const v = (e.target as HTMLInputElement).value;
            formik.setFieldValue('phone', v);
          }}
          onBlur={formik.handleBlur}
          isInvalid={!!(formik.touched.phone && formik.errors.phone)}
        />
        {formik.touched.phone && formik.errors.phone && (
          <Form.Text className="text-danger">{formik.errors.phone}</Form.Text>
        )}
      </Form.Group>

      <Form.Group className="mb-3" controlId="firstName">
        <Form.Label>Имя<RequiredIndicator /></Form.Label>
        <Form.Control
          type="text"
          placeholder="Введите имя"
          name="firstName"
          value={formik.values.firstName}
          onChange={(e) => formik.setFieldValue('firstName', nameCharsOnly(e.target.value))}
          onBlur={formik.handleBlur}
          isInvalid={!!(formik.touched.firstName && formik.errors.firstName)}
        />
        {formik.touched.firstName && formik.errors.firstName && (
          <Form.Text className="text-danger">{formik.errors.firstName}</Form.Text>
        )}
      </Form.Group>

      <Form.Group className="mb-3" controlId="lastName">
        <Form.Label>Фамилия<RequiredIndicator /></Form.Label>
        <Form.Control
          type="text"
          placeholder="Введите фамилию"
          name="lastName"
          value={formik.values.lastName}
          onChange={(e) => formik.setFieldValue('lastName', nameCharsOnly(e.target.value))}
          onBlur={formik.handleBlur}
          isInvalid={!!(formik.touched.lastName && formik.errors.lastName)}
        />
        {formik.touched.lastName && formik.errors.lastName && (
          <Form.Text className="text-danger">{formik.errors.lastName}</Form.Text>
        )}
      </Form.Group>

      <Form.Group className="mb-3" controlId="gender">
        <Form.Label>Пол<RequiredIndicator /></Form.Label>
        <Form.Select
          aria-label="Выберите пол"
          name="gender"
          value={formik.values.gender}
          onChange={(e) => formik.setFieldValue('gender', e.target.value)}
          onBlur={formik.handleBlur}
          isInvalid={!!(formik.touched.gender && formik.errors.gender)}
        >
          <option value="" disabled>
            Выберите
          </option>
          <option value="male">Мужской</option>
          <option value="female">Женский</option>
        </Form.Select>
        {formik.touched.gender && formik.errors.gender && (
          <Form.Text className="text-danger">{formik.errors.gender}</Form.Text>
        )}
      </Form.Group>
      <button type="submit" style={{ display: 'none' }} />
    </Form>
  );
}

export default PersonalDataForm;
