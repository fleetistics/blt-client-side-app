import {
  Bike,
  CalendarDays,
  Camera,
  CarFront,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  Clock,
  Copy,
  Eye,
  EyeOff,
  Footprints,
  Helicopter,
  ImagePlus,
  Motorbike,
  Navigation,
  PawPrint,
  QrCode,
  Sailboat,
  Scooter,
  ShieldCheck,
  Tractor,
  Trash2,
  Truck,
  User,
  VenetianMask,
  Video,
  X,
  FileText,
  Flag,
  Hash,
  House,
  Mail,
  MapPin,
  Phone,
  Star,
  TriangleAlert,
  type LucideIcon,
} from 'lucide-react-native';
import { cssInterop } from 'nativewind';

function iconWithClassName(icon: LucideIcon) {
  cssInterop(icon, {
    className: {
      target: 'style',
      nativeStyleToProp: {
        color: true,
        opacity: true,
      },
    },
  });
}

[Bike, CalendarDays, Camera, CarFront, Check, ChevronDown, ChevronLeft, ChevronRight, CircleCheck, Clock, Copy, Eye, EyeOff, Footprints, Helicopter, ImagePlus, Motorbike, Navigation, PawPrint, QrCode, Sailboat, Scooter, ShieldCheck, Tractor, Trash2, Truck, FileText, Flag, Hash, House, Mail, MapPin, Phone, Star, TriangleAlert, User, VenetianMask, Video, X].forEach(
  iconWithClassName
);

export { Bike, CalendarDays, Camera, CarFront, Check, ChevronDown, ChevronLeft, ChevronRight, CircleCheck, Clock, Copy, Eye, EyeOff, Footprints, Helicopter, ImagePlus, Motorbike, Navigation, PawPrint, QrCode, Sailboat, Scooter, ShieldCheck, Tractor, Trash2, Truck, FileText, Flag, Hash, House, Mail, MapPin, Phone, Star, TriangleAlert, User, VenetianMask, Video, X };
export type { LucideIcon };
