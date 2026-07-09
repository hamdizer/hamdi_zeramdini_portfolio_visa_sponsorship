type TopbarProps = {
  email: string;
  secondaryEmail?: string;
  message: string;
};

export default function Topbar({ email, secondaryEmail, message }: TopbarProps) {
  return (
    <div className="topbar">
      {message} <a href={`mailto:${email}`}>{email}</a>
      {secondaryEmail ? (
        <>
          <br />
          <a href={`mailto:${secondaryEmail}`}>{secondaryEmail}</a>
        </>
      ) : null}
    </div>
  );
}
