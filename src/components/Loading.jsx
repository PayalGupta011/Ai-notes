import { LoaderCircle } from "lucide-react";

function Loading() {
    return (
        <div className="loading-container" role="status">
            <LoaderCircle className="spin" size={26} aria-hidden="true" />

            <p>Generating your summary…</p>

        </div>
    )
}
export default Loading
