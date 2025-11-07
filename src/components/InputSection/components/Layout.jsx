import { useState, useRef, useEffect } from "react";

function Layout({ heading, expand, children }) {
    const [expanded, setExpanded] = useState(expand ?? false);
    const contentRef = useRef(null);
    const [maxHeight, setMaxHeight] = useState("0px");

    useEffect(() => {
        if (!contentRef.current) return;
        const scrollH = contentRef.current.scrollHeight;
        setMaxHeight(expanded ? `${scrollH}px` : "0px");
    }, [expanded, children]);

    return (
        <section className="w-full bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <button
                type="button"
                aria-expanded={expanded}
                onClick={() => setExpanded((p) => !p)}
                className="w-full flex items-center justify-between gap-3 text-left focus:outline-none focus:ring-2 focus:ring-indigo-200 rounded-md"
            >
                <h4 className="text-lg font-medium text-gray-800">{heading}</h4>
                <svg
                    className={`w-5 h-5 text-indigo-500 transform transition-transform duration-200 ${
                        expanded ? "rotate-180" : "rotate-0"
                    }`}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                >
                    <path
                        fillRule="evenodd"
                        d="M10 3a1 1 0 01.707.293l5 5a1 1 0 11-1.414 1.414L10 5.414 5.707 9.707A1 1 0 114.293 8.293l5-5A1 1 0 0110 3z"
                        clipRule="evenodd"
                    />
                </svg>
            </button>

            <div
                ref={contentRef}
                style={{ maxHeight }}
                className="overflow-hidden transition-all duration-300 ease-in-out mt-3"
            >
                <div className="py-2 text-sm text-gray-700">{children}</div>
            </div>
        </section>
    );
}

export default Layout;