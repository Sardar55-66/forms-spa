// используем react-bootstrap для интерфейса и модалки
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Alert from 'react-bootstrap/Alert';
import ModalComponent from '../components/ModalComponent';
// используем formik для валидации ползунков
import { useFormik } from 'formik';
import { z } from 'zod';
// используем отдельный api уровень для отправки
import { submitApplication } from '../api/submit';
// используем zustand для доступа к данным со всех шагов
import { usePersonalDataFormStore } from '../state/personalDataForm';
import { useAddressFormStore } from '../state/addressForm';
import { useLoanParamsFormStore } from '../state/loanParamsForm';
import type { ApplicationPayload } from '../types';
import { zodErrorsToFormik } from '../utils/zodToFormik';
import { RequiredIndicator } from '../components/RequiredIndicator';
import { useState } from 'react';

const schema = z.object({
  amount: z.number().min(200).max(1000),
  days: z.number().min(10).max(30),
});

type LoanValues = z.infer<typeof schema>;

function LoanParamsForm() {
  const { amount, days, setAmount, setDays } = useLoanParamsFormStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const { firstName, lastName, phone, gender } = usePersonalDataFormStore();
  const { workplace, address } = useAddressFormStore();

  const formik = useFormik<LoanValues>({
    initialValues: { amount, days },
    enableReinitialize: true,
    validate: (values) => {
      const result = schema.safeParse(values);
      if (result.success) return {};
      return zodErrorsToFormik<LoanValues>(result.error);
    },
    validateOnChange: true,
    onSubmit: async () => {
      try {
        setIsSubmitting(true);
        setSubmitError(null);
        const payload: ApplicationPayload = {
          phone,
          firstName,
          lastName,
          gender,
          workplace,
          address,
          amount,
          days,
        };
        await submitApplication(payload);
        setShowModal(true);
      } catch (err) {
        setSubmitError(
          err instanceof Error ? err.message : 'Ошибка отправки заявки. Попробуйте позже.'
        );
      } finally {
        setIsSubmitting(false);
      }
    },
  });
  const handleSubmit = async () => {
    const errs = await formik.validateForm();
    if (Object.keys(errs).length > 0) return;
    formik.submitForm();
  };

  return (
    <>
      <Form noValidate onSubmit={formik.handleSubmit}>
        <h2 className="mb-4 text-center">Параметры займа</h2>
        <Form.Group className="mb-4" controlId="loanAmount">
          <Form.Label>
            Сумма займа: <strong>${amount}</strong><RequiredIndicator />
          </Form.Label>
          <Form.Range
            min={200}
            max={1000}
            step={100}
            value={amount}
            onChange={(e) => {
              const v = Number(e.target.value);
              setAmount(v);
              formik.setFieldValue('amount', v);
            }}
          />
        </Form.Group>

        <Form.Group className="mb-4" controlId="loanDays">
          <Form.Label>
            Срок займа: <strong>{days}</strong> дней<RequiredIndicator />
          </Form.Label>
          <Form.Range
            min={10}
            max={30}
            step={1}
            value={days}
            onChange={(e) => {
              const v = Number(e.target.value);
              setDays(v);
              formik.setFieldValue('days', v);
            }}
          />
        </Form.Group>

        {submitError && (
          <Alert variant="danger" dismissible onClose={() => setSubmitError(null)}>
            {submitError}
          </Alert>
        )}
        <div className="d-flex gap-2">
          <Button
            variant="primary"
            type="button"
            onClick={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Отправка...' : 'Подать заявку'}
          </Button>
        </div>
      </Form>

      <ModalComponent
        show={showModal}
        onClose={() => setShowModal(false)}
        title={`Поздравляем, ${lastName} ${firstName}!`}
      >
        Вам одобрено <span className="fw-bold">${amount}</span> на {days} дней.
      </ModalComponent>
    </>
  );
}

export default LoanParamsForm;
