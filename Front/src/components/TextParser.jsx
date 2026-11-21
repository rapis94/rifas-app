
export default function TextParser({ children, ...props }) {
    const regex = /(\*\*.*?\*\*|_.*?_)/g;

    const parts = children.split(regex);

    return (
        <p {...props}>
            {parts.map((part, index) => {
                if (
                    part.startsWith("**") &&
                    part.endsWith("**")
                ) {
                    return (
                        <b key={index}>
                            {part.slice(2, -2)}
                        </b>
                    );
                }

                if (
                    part.startsWith("_") &&
                    part.endsWith("_")
                ) {
                    return (
                        <i key={index}>
                            {part.slice(1, -1)}
                        </i>
                    );
                }

                return part;
            })}
        </p>
    );
}

export function TitleParser({ children, ...props }) {
    const regex = /(\*\*.*?\*\*|_.*?_)/g;

    const parts = children.split(regex);

    return (
        <h1 {...props}>
            {parts.map((part, index) => {
                if (
                    part.startsWith("**") &&
                    part.endsWith("**")
                ) {
                    return (
                        <b key={index}>
                            {part.slice(2, -2)}
                        </b>
                    );
                }

                if (
                    part.startsWith("_") &&
                    part.endsWith("_")
                ) {
                    return (
                        <i key={index}>
                            {part.slice(1, -1)}
                        </i>
                    );
                }

                return part;
            })}
        </h1>
    );
}