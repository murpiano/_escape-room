type FormButtonProps = {
  bemBlock: string;
  name: string;
  disabled?: boolean;
};
function FormButton({ bemBlock, name, disabled }: FormButtonProps): JSX.Element {
  return (
    <button className={`btn btn--accent ${bemBlock}`} type="submit" disabled={disabled}>
      {name}
    </button>
  );
}

export { FormButton };
