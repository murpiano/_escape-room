import { FieldErrors, FieldValues, UseFormRegister } from 'react-hook-form';
import {
  UserDataForBooking,
  UserDataForLogin,
} from '../../const/template-const';
import { UserDataFieldType } from '../../types/common';
import { isDemo } from '../../services/demo-storage';
import { store } from '../../store/store';

type UserDataProps<T extends FieldValues = FieldValues> = {
  field: UserDataFieldType;
  register: UseFormRegister<T>;
  errors: FieldErrors<T>;
};

function UserData<T extends FieldValues>({ field, register, errors }: UserDataProps<T>): JSX.Element {
  const userData: Record<UserDataFieldType, { name: string; label: string; id: string; type: string; pattern?: string; placeholder: string; error?: string }> = { ...UserDataForBooking, ...UserDataForLogin };
  const { name, label, id, type, pattern = '', placeholder, error = '' } = userData[field];

  const currentPattern = new RegExp(pattern);
  const currentMessage = String(error);

  const peopleMinMax = store.getState().quest.quest?.peopleMinMax;
  const message = errors[name]?.message;
  const defaults: Record<string, string> = { email: 'guest@example.com', password: 'demo123', name: 'Гость', tel: '9001234567' };

  return (
    <div className="custom-input booking-form__input">
      <label className="custom-input__label" htmlFor={id}>
        {label}
      </label>
      <input
        {...register(name as Parameters<typeof register>[0], {
          required: {
            value: true,
            message: 'Заполните',
          },
          pattern: {
            value: currentPattern,
            message: currentMessage,
          },
          validate: (value) => name !== 'person' || !peopleMinMax || (Number(value) >= peopleMinMax[0] && Number(value) <= peopleMinMax[1]) || `От ${peopleMinMax[0]} до ${peopleMinMax[1]} участников`,
        })}
        defaultValue={isDemo ? defaults[name] : undefined}
        type={type}
        aria-invalid={Boolean(errors[name])}
        aria-describedby={errors[name] ? `${id}-error` : undefined}
        id={id}
        name={name}
        placeholder={placeholder}
        required
      />
      {typeof message === 'string' && <p id={`${id}-error`} role="alert">{message}</p>}
    </div>
  );
}

export { UserData };
