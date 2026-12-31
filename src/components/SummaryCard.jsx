import {Copy , Check , Sparkles} from "lucide-react"

import { useState } from "react"
import {copyText} from "../utils/copyText"

function SummaryCard({summary}) {
    const [copied , setCopied ] = useState(false)

    const handleCopy = async () => {
        try {
            await copyText(summary)
            setCopied(true)

            setTimeout(() => {
                setCopied(false)
            },2000)
        } catch {
            alert("Unable to copy text")
        }
    }

    return (

        <div>
            <div className="summary-heading">

                <div>
                    <Sparkles size={21}/>
                    <h2>Your summary</h2>
                </div>

                <button onClick={handleCopy} className="copy-btn">
                {copied ? <Check size={17} /> : <Copy size={17}/>}
                {copied ? "Copied" : "Copy"}
                </button>
            </div>
            <div className="summary-content">
                {summary}
            </div>
        </div>

    )
}
export default SummaryCard
