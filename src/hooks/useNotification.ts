import { useEffect, useState } from "react";

// バックエンド実装時に使用するWebSocket通知フック
export const useNotification = () => {
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    // TODO: バックエンド実装時にWebSocket接続を追加
    /*
    const socket = new WebSocket('ws://localhost:8000/ws');
    
    socket.onopen = () => {
      console.log('通知サーバーに接続しました');
      setIsConnected(true);
    };

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      
      if (data.type === 'reminder') {
        // ブラウザ通知を表示
        if (Notification.permission === 'granted') {
          new Notification(data.task.title, {
            body: data.message,
            icon: '/favicon.ico',
            tag: `reminder-${data.task.id}`
          });
        }
      }
    };

    socket.onclose = () => {
      console.log('通知サーバーから切断されました');
      setIsConnected(false);
      // TODO: 再接続ロジックを追加
    };

    socket.onerror = (error) => {
      console.error('WebSocket エラー:', error);
    };

    return () => {
      socket.close();
    };
    */
  }, []);

  return {
    isConnected,
    // TODO: 手動通知送信などの機能を追加
  };
};

// 通知権限を管理するフック
export const useNotificationPermission = () => {
  const [permission, setPermission] = useState<NotificationPermission>(
    typeof Notification !== "undefined" ? Notification.permission : "denied"
  );

  const requestPermission = async (): Promise<boolean> => {
    if (typeof Notification === "undefined") {
      return false;
    }

    const result = await Notification.requestPermission();
    setPermission(result);
    return result === "granted";
  };

  return {
    permission,
    requestPermission,
    isGranted: permission === "granted",
    isSupported: typeof Notification !== "undefined",
  };
};
