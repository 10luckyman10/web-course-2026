/**
 * Красное сообщение об ошибке (в том числе пришедшей от сервера).
 * @param {{ text: string }} props
 */
export default function ErrorMessage({ text }) {
  if (!text) return null;
  return <p className="message">{text}</p>;
}
