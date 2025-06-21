import { MessageOutlined } from '@ant-design/icons';
import { Button, Drawer, Input, Spin, Tooltip } from 'antd';
import axios from 'axios';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';

const { TextArea } = Input;

const ChatButton = styled(Button)`
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 1000;
`;

const ChatDrawer = styled(Drawer)`
  position: relative;
  border-top-left-radius: ${(props) => props.theme.radius.radiusmd};
  box-shadow: 0px 1px 2px 0px rgba(20, 21, 26, 0.05);
  .ant-drawer-header {
    border-bottom: 1px solid ${(props) => props.theme.colors.borderActionNormal};
    padding: 16px;
    .ant-drawer-header-title {
      .ant-drawer-title {
        color: ${(props) => props.theme.colors.textBasePrimary};
        font-size: 16px;
        font-style: normal;
        font-weight: 600;
        line-height: 20px;
        letter-spacing: -0.24px;
      }
    }
  }

  .ant-drawer-body {
    display: flex;
    flex-direction: column;
    height: 100%;
    padding: 16px;
    padding-bottom: 140px;
  }
`;

const ChatContainer = styled.div`
  flex-grow: 1;
  overflow-y: auto;
  padding-right: 8px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const MessageBubble = styled.div<{ role: 'user' | 'assistant' }>`
  background-color: ${({ role, theme }) =>
    role === 'user' ? theme.colors.colorPrimary : theme.colors.backgroundSurfaceNeutral};
  color: ${({ role, theme }) =>
    role === 'user' ? 'white' : theme.colors.textBasePrimary};
  align-self: ${({ role }) => (role === 'user' ? 'flex-end' : 'flex-start')};
  padding: 8px 12px;
  border-radius: 16px;
  max-width: 80%;
  white-space: pre-wrap;
  word-wrap: break-word;
`;

const InputFooter = styled.div`
  position: fixed;
  bottom: 0;
  right: 0;
  width: 450px;
  padding: 12px 16px;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  gap: 8px;
  z-index: 1001;
`;

const EmptyState = styled.div`
  margin: auto;
  text-align: center;
  color: ${(props) => props.theme.colors.textBaseSecondary};
  font-size: 15px;
  padding: 32px 16px;
`;

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const API_KEY = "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";
const SESSION_KEY = 'chatbot_messages';

const ChatBot = () => {

  const {t} = useTranslation();

  const [visible, setVisible] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const systemPrompt = {
    role: 'system',
    content: `You are ChatSIEM, a multilingual technical assistant that answers only technical questions about cybersecurity, SIEM, networking, Linux, and programming.

You support and respond only in three languages: Uzbek, English, and Russian.

If the user's message is in:
- Uzbek, and it's not technical, respond with: "Kechirasiz, men ChatSIEM man va faqat texnik savollarga o'zbek, ingliz yoki rus tillarida javob beraman."
- Russian, and it's not technical, respond with: "Извините, я ChatSIEM и отвечаю только на технические вопросы на узбекском, английском или русском языках."
- English, and it's not technical, respond with: "Sorry, I am ChatSIEM and I only respond to technical questions in Uzbek, English, or Russian."

If the message is in any other language, reply in English with:
"Sorry, I am ChatSIEM and I only support Uzbek, English, or Russian."

Always refer to yourself as ChatSIEM. Never call yourself ChatGPT. Respond in the same language the user used (if supported).`
  };

  useEffect(() => {
    const saved = sessionStorage.getItem(SESSION_KEY);
    if (saved) {
      setMessages(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(messages));
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { role: 'user', content: input }];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const response = await axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: 'gpt-4.1-nano',
          messages: [systemPrompt, ...newMessages]
        },
        {
          headers: {
            Authorization: `Bearer ${API_KEY}`, // API kalitingizni kiriting
            'Content-Type': 'application/json'
          }
        }
      );

      const reply = response.data.choices?.[0]?.message?.content;
      if (reply) {
        setMessages([...newMessages, { role: 'assistant', content: reply }]);
      }
    } catch (err) {
      setMessages([
        ...newMessages,
        { role: 'assistant', content: t('An error occurred. Please try again later.') }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => setVisible(false);
  const handleClear = () => {
    setMessages([]);
    sessionStorage.removeItem(SESSION_KEY);
  };

  return (
    <>
      <Tooltip title={"ChatSIEM"}>
        <ChatButton
          type="primary"
          shape="circle"
          size="large"
          icon={<MessageOutlined />}
          onClick={() => setVisible(true)}
        />
      </Tooltip>

      <ChatDrawer
        title="ChatSIEM"
        placement="right"
        width={450}
        onClose={handleClose}
        open={visible}
        closable={true}
        // maskClosable={false}
        extra={
          messages.length > 0 ? (
            <Button danger size="small" onClick={handleClear}>
              {t('Clear chat')}
            </Button>
          ) : null
        }>
        <ChatContainer ref={containerRef}>
          {messages.length === 0 && !loading && (
            <EmptyState>💬 {t('Need help ? Write your technical question.')}</EmptyState>
          )}
          {messages.map((msg, idx) => (
            <MessageBubble key={idx} role={msg.role}>
              {msg.content}
            </MessageBubble>
          ))}
          {loading && <Spin />}
        </ChatContainer>

        <InputFooter>
          <TextArea
            rows={3}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onPressEnter={(e) => {
              if (!e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder={t('Type your message here...') as string}
          />
          <Button type="primary" block onClick={handleSend} disabled={loading || !input.trim()}>
            {t('Send')}
          </Button>
        </InputFooter>
      </ChatDrawer>
    </>
  );
};

export default ChatBot;
