import { useEffect } from 'react';
// используем react-bootstrap для быстрой вёрстки форм
import Form from 'react-bootstrap/Form';
// используем formik для управления формами и валидации
import { useFormik } from 'formik';
import { z } from 'zod';
// используем zustand для кэширования категорий и значений полей
import { useCategoryStore } from '../state/categoryStore';
import { useAddressFormStore } from '../state/addressForm';
import { zodErrorsToFormik } from '../utils/zodToFormik';
import { RequiredIndicator } from '../components/RequiredIndicator';

const schema = z.object({
  workplace: z.string().min(1, 'Выберите место работы'),
  address: z.string().min(1, 'Введите адрес проживания'),
});

type AddressValues = z.infer<typeof schema>;


function AddressForm() {
  const { categories, isLoading, error, loadCategories } = useCategoryStore();
  const { workplace, address, setWorkplace, setAddress } = useAddressFormStore();

  const formik = useFormik<AddressValues>({
    initialValues: { workplace: workplace || '', address: address || '' },
    enableReinitialize: true,
    validate: (values) => {
      const result = schema.safeParse(values);
      if (result.success) return {};
      return zodErrorsToFormik<AddressValues>(result.error);
    },
    validateOnChange: true,
    onSubmit: () => {},
  });

  useEffect(() => void loadCategories(), [loadCategories]);

  useEffect(() => {
    setWorkplace(formik.values.workplace);
    setAddress(formik.values.address);
  }, [formik.values.workplace, formik.values.address, setWorkplace, setAddress]);

  useEffect(() => {
    const handler = async () => {
      const errs = await formik.validateForm();
      if (Object.keys(errs).length === 0) {
        window.dispatchEvent(new Event('next-allowed'));
      } else {
        formik.setTouched({ workplace: true, address: true });
      }
    };
    window.addEventListener('request-next', handler);
    return () => window.removeEventListener('request-next', handler);
  }, [formik.validateForm, formik.setTouched]);

  return (
    <Form noValidate onSubmit={formik.handleSubmit}>
      <h2 className="mb-4 text-center">Адрес и место работы</h2>
      <Form.Group className="mb-3" controlId="workplace">
        <Form.Label>Место работы<RequiredIndicator /></Form.Label>
        <Form.Select
          aria-label="Выберите категорию"
          name="workplace"
          disabled={isLoading || !!error}
          value={formik.values.workplace}
          onChange={(e) => formik.setFieldValue('workplace', e.target.value)}
          onBlur={formik.handleBlur}
          isInvalid={!!(formik.touched.workplace && formik.errors.workplace)}
        >
          <option value="" disabled>
            {isLoading ? 'Загрузка...' : error ? 'Ошибка загрузки' : 'Выберите из списка'}
          </option>
          {categories.map((slug) => (
            <option key={slug} value={slug}>
              {slug}
            </option>
          ))}
        </Form.Select>
        {formik.touched.workplace && formik.errors.workplace && (
          <Form.Text className="text-danger">{formik.errors.workplace}</Form.Text>
        )}
      </Form.Group>

      <Form.Group className="mb-3" controlId="address">
        <Form.Label>Адрес проживания<RequiredIndicator /></Form.Label>
        <Form.Control
          type="text"
          placeholder="Введите адрес проживания"
          name="address"
          value={formik.values.address}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          isInvalid={!!(formik.touched.address && formik.errors.address)}
        />
        {formik.touched.address && formik.errors.address && (
          <Form.Text className="text-danger">{formik.errors.address}</Form.Text>
        )}
      </Form.Group>
    </Form>
  );
}

export default AddressForm;
