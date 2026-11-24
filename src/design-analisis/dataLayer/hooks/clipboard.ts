import Clipboard from '@react-native-clipboard/clipboard';
import { GlobalToast } from '@/app.Commons/utils/global-toast';

export function copyToClipboard(value: string, label: string) {
  Clipboard.setString(value);
  GlobalToast.ShowSuccess(`${label} copied to clipboard`);
}
