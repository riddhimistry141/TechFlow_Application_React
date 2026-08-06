import LoadingSpinner from "./LoadingSpinner";
import { useLoading } from "../../context/LoadingContext";

function GlobalLoader() {
  const { loading, text } = useLoading();

  // Only render the loading overlay when the loading flag is active.
  if (!loading) return null;

  return <LoadingSpinner text={text} />;
}

export default GlobalLoader;
