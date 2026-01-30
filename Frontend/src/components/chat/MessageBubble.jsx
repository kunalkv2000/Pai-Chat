import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize from 'rehype-sanitize';
import Avatar from '../ui/Avatar';

const MessageBubble = ({ role, content }) => {
    const isUser = role === 'user';
    const isBot = role === 'assistant';

    return (
        <div className={`flex gap-3 max-w-[85%] sm:max-w-[75%] items-end ${isUser ? 'self-end flex-row-reverse' : 'self-start'}`}>
            <Avatar isBot={!isUser} className="shadow-sm" />

            <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${isUser
                ? 'bg-blue-600 text-white rounded-br-none'
                : 'bg-white border border-gray-100 text-gray-800 rounded-bl-none dark:bg-zinc-800 dark:border-zinc-700 dark:text-gray-200'
                }`}>
                <div className={`prose prose-sm max-w-none ${isUser ? 'prose-invert' : 'dark:prose-invert'}`}>
                    <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw, rehypeSanitize]}>{content}</ReactMarkdown>
                </div>
            </div>
        </div>
    );
};

export default MessageBubble;
