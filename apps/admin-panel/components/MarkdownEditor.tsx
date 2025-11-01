"use client";

import React from "react";
import MDEditor from "@uiw/react-md-editor";
import rehypeSanitize from "rehype-sanitize";
import { getCodeString } from "rehype-rewrite";
import katex from "katex";
import "katex/dist/katex.css";
import { Label } from "./ui/label";

interface MarkdownEditorProps {
    label: string;
    value: string;
    setValue: (val: string) => void;
    error?: string;
}

export function MarkdownEditor({
    label,
    value,
    setValue,
    error,
}: MarkdownEditorProps) {
    return (
        <div className="space-y-2">
            {label && <Label>{label}</Label>}

            <MDEditor
                value={value}
                onChange={(val) => setValue(val ?? "")}
                previewOptions={{
                    rehypePlugins: [[rehypeSanitize]],
                    components: {
                        code: ({ children = [], className, ...props }) => {
                            // Handle inline $$...$$
                            if (typeof children === "string" && /\$\$(.*)\$\$/.test(children)) {
                                const html = katex.renderToString(
                                    children.replace(/\$\$(.*)\$\$/, "$1"),
                                    { throwOnError: false }
                                );
                                return (
                                    <code
                                        dangerouslySetInnerHTML={{ __html: html }}
                                        style={{ background: "transparent" }}
                                    />
                                );
                            }

                            // Handle code blocks with language-katex
                            const code =
                                props.node && props.node.children
                                    ? getCodeString(props.node.children)
                                    : children;
                            if (
                                typeof code === "string" &&
                                typeof className === "string" &&
                                /language-katex/.test(className.toLowerCase())
                            ) {
                                const html = katex.renderToString(code, { throwOnError: false });
                                return (
                                    <code
                                        style={{ fontSize: "150%" }}
                                        dangerouslySetInnerHTML={{ __html: html }}
                                    />
                                );
                            }

                            // Default code render
                            return <code className={String(className)}>{children}</code>;
                        },
                    },
                }}
            />

            {error && <p className="text-sm text-red-500">{error}</p>}
        </div>
    );
}
