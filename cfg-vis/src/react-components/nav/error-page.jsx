import { useNavigate, useRouteError } from "react-router-dom";

export default function ErrorPage() {
  const error = useRouteError();
  console.error(error);

  let navigate = useNavigate();

  function handleClick() {
    navigate("/");
  }

  return (
    <div id="error-page">
      <h1>Page Reload</h1>
      <p>A page reload clears the temporarily stored graph data. The application must be restarted.</p>
      <button type="button" onClick={handleClick}>
           Restart Application
      </button>
    </div>
  );
}