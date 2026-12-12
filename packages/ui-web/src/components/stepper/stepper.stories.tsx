import { defineStepper } from '@stepperize/react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { z } from 'zod';
import { Button } from '../button/button.js';
import { Card, CardContent } from '../card/card.js';
import { FieldGroup } from '../field/field.js';
import { useAppForm } from '../form/use-app-form.js';
import { Stepper, StepperActions, StepperNav, StepperPanel } from './stepper.js';

const meta = { title: 'Components/Stepper', component: Stepper } satisfies Meta<typeof Stepper>;
export default meta;
type Story = StoryObj<typeof meta>;

// Each step owns a Zod schema; Stepperize refuses Next until the step's data passes it.
const addressSchema = z.object({
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter a 10-digit mobile number'),
  address: z.string().trim().min(10, 'Add house number, street and area')
});
const slotSchema = z.object({ slot: z.string().min(1, 'Choose a delivery slot') });
const paymentSchema = z.object({ method: z.string().min(1, 'Choose how to pay') });

const checkout = defineStepper([
  { id: 'address', title: 'Address', description: 'Where to deliver', schema: addressSchema },
  { id: 'slot', title: 'Slot', description: 'When', schema: slotSchema },
  { id: 'payment', title: 'Payment', description: 'UPI, card or cash', schema: paymentSchema }
]);

type Values = Record<string, string>;

const useStepForm = (defaults: Values, onNext: (value: Values) => Promise<unknown>) =>
  useAppForm({ defaultValues: defaults, onSubmit: ({ value }) => onNext(value) });
type StepFormApi = ReturnType<typeof useStepForm>;

function StepForm({
  defaults,
  disabled,
  loading,
  isFirst,
  isLast,
  onBack,
  onNext,
  children
}: {
  defaults: Values;
  disabled?: boolean;
  loading?: boolean;
  isFirst: boolean;
  isLast: boolean;
  onBack: () => void;
  onNext: (value: Values) => Promise<unknown>;
  children: (form: StepFormApi) => React.ReactNode;
}) {
  const form = useStepForm(defaults, onNext);
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        void form.handleSubmit();
      }}
    >
      <StepperPanel>
        <FieldGroup>{children(form)}</FieldGroup>
        <StepperActions>
          <Button type='button' variant='outline' disabled={isFirst || disabled} onClick={onBack}>
            Back
          </Button>
          <form.AppForm>
            <form.SubmitButton disabled={disabled} loading={loading || undefined}>
              {isLast ? 'Place order' : 'Next'}
            </form.SubmitButton>
          </form.AppForm>
        </StepperActions>
      </StepperPanel>
    </form>
  );
}

function Checkout({
  start,
  disabled,
  loading
}: {
  start?: 'payment';
  disabled?: boolean;
  loading?: boolean;
}) {
  const stepper = checkout.useStepper({
    linear: true,
    snapshot:
      start === 'payment'
        ? {
            step: 'payment',
            history: ['address', 'slot'],
            complete: ['address', 'slot'],
            data: {
              address: { phone: '9876543210', address: 'Flat 302, 5th Cross, Koramangala' },
              slot: { slot: 'now' }
            }
          }
        : undefined,
    onFinish: () => new Promise((resolve) => setTimeout(resolve, 1200))
  });

  const issues = stepper.issues();
  const common = {
    disabled,
    loading: loading || stepper.isPending,
    isFirst: stepper.isFirst,
    isLast: stepper.isLast,
    onBack: () => void stepper.prev(),
    onNext: (value: Values) => stepper.next(value)
  };
  const saved = (id: string) => (stepper.data as Record<string, Values | undefined>)[id];

  return (
    <Card className='max-w-xl'>
      <CardContent>
        <Stepper>
          <StepperNav
            steps={stepper.steps}
            stateOf={(id) => stepper.state(id as 'address')}
            onStepSelect={disabled ? undefined : (id) => void stepper.goTo(id as 'address')}
          />
          {stepper.isFinished ? (
            <p role='status' className='font-medium text-success'>
              Order placed. Arriving in 10 minutes.
            </p>
          ) : (
            stepper.match({
              address: () => (
                <StepForm
                  key='address'
                  defaults={saved('address') ?? { phone: '', address: '' }}
                  {...common}
                >
                  {(form) => (
                    <>
                      <form.AppField
                        name='phone'
                        children={(f) => (
                          <f.TextField
                            label='Mobile number'
                            type='tel'
                            required
                            disabled={disabled}
                          />
                        )}
                      />
                      <form.AppField
                        name='address'
                        children={(f) => (
                          <f.TextareaField label='Full address' required disabled={disabled} />
                        )}
                      />
                    </>
                  )}
                </StepForm>
              ),
              slot: () => (
                <StepForm key='slot' defaults={saved('slot') ?? { slot: '' }} {...common}>
                  {(form) => (
                    <form.AppField
                      name='slot'
                      children={(f) => (
                        <f.SelectField
                          label='Delivery slot'
                          required
                          disabled={disabled}
                          options={[
                            { value: 'now', label: 'Now (10 minutes)' },
                            { value: 'evening', label: 'Today, 6 to 8 PM' }
                          ]}
                        />
                      )}
                    />
                  )}
                </StepForm>
              ),
              payment: () => (
                <StepForm
                  key='payment'
                  defaults={saved('payment') ?? { method: 'upi' }}
                  {...common}
                >
                  {(form) => (
                    <form.AppField
                      name='method'
                      children={(f) => (
                        <f.SelectField
                          label='Pay with'
                          required
                          disabled={disabled}
                          options={[
                            { value: 'upi', label: 'UPI' },
                            { value: 'card', label: 'Debit or credit card' },
                            { value: 'cod', label: 'Cash on delivery' }
                          ]}
                        />
                      )}
                    />
                  )}
                </StepForm>
              )
            })
          )}
          {issues && issues.length > 0 && (
            <ul role='alert' className='text-sm text-destructive'>
              {issues.map((issue, i) => (
                <li key={i}>{issue.message}</li>
              ))}
            </ul>
          )}
        </Stepper>
      </CardContent>
    </Card>
  );
}

/** Next is refused until the step's Zod schema passes. Try Next with empty fields. */
export const Default: Story = { render: () => <Checkout /> };
/** Last step: earlier steps show a tick and can be clicked to go back. */
export const LastStep: Story = { render: () => <Checkout start='payment' /> };
export const Disabled: Story = { render: () => <Checkout start='payment' disabled /> };
export const Loading: Story = { render: () => <Checkout start='payment' loading /> };
export const Dark: Story = {
  render: () => <Checkout start='payment' />,
  globals: { theme: 'dark' }
};
