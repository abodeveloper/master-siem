import { MessageOutlined } from '@ant-design/icons';
import { Button, Drawer, Input, Spin, Tooltip } from 'antd';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';
import { useMutation } from 'react-query';
import ApiService from 'api/ApiService';

const { TextArea } = Input;

const ChatButton = styled(Button)`
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 1000;
  width: 50px !important;
  height: 50px !important;
  border-radius: 15px !important;
`;

const ChatDrawer = styled(Drawer)`
  .ant-drawer-header {
    border-bottom: 1px solid ${(props) => props.theme.colors.borderActionNormal};
  }

  .ant-drawer-title {
    color: ${(props) => props.theme.colors.textBasePrimary};
    font-size: 16px;
    font-weight: 600;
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
  color: ${({ role, theme }) => (role === 'user' ? 'white' : theme.colors.textBasePrimary)};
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
  background-color: ${(props) => props.theme.globalColors.backgroundBaseColor};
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

const SESSION_KEY = 'chatbot_messages';

const ChatBot = () => {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  const mutation = useMutation({
    mutationFn: (msgs: Message[]) => ApiService.AnyRequest('chat_siem.chat', { messages: msgs }),
    onSuccess: (response) => {
      if (response?.role === 'assistant' && response?.content) {
        setMessages((prev) => [...prev, { role: 'assistant', content: response.content }]);
      }
    },
    onError: () => {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: t('An error occurred. Please try again later.')
        }
      ]);
    }
  });

  useEffect(() => {
    const saved = sessionStorage.getItem(SESSION_KEY);
    if (saved) setMessages(JSON.parse(saved));

    window.insertToChat = (text: string) => {
      setVisible(true);
      setInput((prev) => (prev ? prev + '\n' + text : text));
    };

    return () => {
      delete window.insertToChat;
    };
  }, []);

  useEffect(() => {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(messages));
    containerRef.current?.scrollTo({ top: containerRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const newMessages = [...messages, { role: 'user', content: input }];
    setMessages(newMessages);
    setInput('');
    mutation.mutate(newMessages);
  };

  const handleClose = () => setVisible(false);
  const handleClear = () => {
    setMessages([]);
    sessionStorage.removeItem(SESSION_KEY);
  };

  return (
    <>
      <Tooltip title={'ChatSIEM'}>
        <ChatButton
          type="primary"
          icon={<MessageOutlined style={{ fontSize: 28 }} />}
          onClick={() => setVisible(true)}
        />
      </Tooltip>

      <ChatDrawer
        title="ChatSIEM"
        placement="right"
        width={450}
        open={visible}
        onClose={handleClose}
        closable
        extra={
          messages.length > 0 && (
            <Button danger size="small" onClick={handleClear}>
              {t('Clear chat')}
            </Button>
          )
        }>
        <ChatContainer ref={containerRef}>
          {messages.length === 0 && !mutation.isLoading && (
            <EmptyState>💬 {t('Need help ? Write your technical question.')}</EmptyState>
          )}
          {messages.map((msg, idx) => (
            <MessageBubble key={idx} role={msg.role}>
              {msg.content}
            </MessageBubble>
          ))}
          {mutation.isLoading && <Spin />}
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
          <Button
            type="primary"
            block
            onClick={handleSend}
            disabled={mutation.isLoading || !input.trim()}>
            {t('Send')}
          </Button>
        </InputFooter>
      </ChatDrawer>
    </>
  );
};

export default ChatBot;
