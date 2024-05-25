import { notification } from 'antd';

type NotificationType = 'success' | 'info' | 'warning' | 'error';
type PlacementType = 'top ' | 'topLeft' | 'topRight' | 'bottom' | 'bottomLeft' | 'bottomRight';

class NotificationService {
  mode: NotificationType = 'success';
  message: string = '';
  description: string = '';
  duration: number | null = 2;
  placement: PlacementType = 'topRight';

  setMode(mode: NotificationType) {
    this.mode = mode;
    return this;
  }

  setDuration(duration: number) {
    this.duration = duration;
    return this;
  }

  setPlacement(placement: PlacementType) {
    this.placement = placement;
    return this;
  }

  setMessage(message: string) {
    this.message = message;
    return this;
  }

  setDesc(description: string) {
    this.description = description;
    return this;
  }

  get config(): any {
    return {
      message: this.message,
      description: this.description,
      duration: this.duration,
      placement: this.placement
    };
  }

  success() {
    notification.success(this.config);
  }

  error() {
    notification.error(this.config);
  }

  warning() {
    notification.warning(this.config);
  }

  reset() {
    this.mode = 'success';
    this.message = '';
    this.description = '';
    this.duration = 2;
    this.placement = 'topRight';
  }
}

const toast = new NotificationService();

export default toast;
