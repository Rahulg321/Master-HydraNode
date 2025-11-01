const HtmlContent = ({ content }: { content: string }) => {
    return <div dangerouslySetInnerHTML={{ __html: content }} className="bg-gray-200" />;
};

export default HtmlContent;
