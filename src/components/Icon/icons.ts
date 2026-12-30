// Figma icon assets (ADS Components - RTL -> Icon page, Global Icons set),
// harvested via Copy-as-SVG and cleaned (guide rects removed).
// Names are the Figma layer names in kebab-case.
import iconAddCircle from "../../images/figma-icons/global/add-circle.svg";
import iconAddItem from "../../images/figma-icons/global/add-item.svg";
import iconApple1 from "../../images/figma-icons/global/apple-1.svg";
import iconArrowDown from "../../images/figma-icons/global/arrow-down.svg";
import iconArrowLeft from "../../images/figma-icons/global/arrow-left.svg";
import iconArrow from "../../images/figma-icons/global/arrow.svg";
import iconBalini from "../../images/figma-icons/global/balini.svg";
import iconCheckmark from "../../images/figma-icons/global/checkmark.svg";
import iconDoctor from "../../images/figma-icons/global/doctor.svg";
import iconEducationalHat from "../../images/figma-icons/global/educational-hat.svg";
import iconFreeFood from "../../images/figma-icons/global/free-food.svg";
import iconHamburger from "../../images/figma-icons/global/hamburger.svg";
import iconHide from "../../images/figma-icons/global/hide.svg";
import iconJob from "../../images/figma-icons/global/job.svg";
import iconList from "../../images/figma-icons/global/list.svg";
import iconLoading from "../../images/figma-icons/global/loading.svg";
import iconLogout from "../../images/figma-icons/global/logout.svg";
import iconMagnifier from "../../images/figma-icons/global/magnifier.svg";
import iconNotification from "../../images/figma-icons/global/notification.svg";
import iconPageDot from "../../images/figma-icons/global/page-dot.svg";
import iconPlay from "../../images/figma-icons/global/play.svg";
import iconPlusMinus from "../../images/figma-icons/global/plus-minus.svg";
import iconPostMotor from "../../images/figma-icons/global/post-motor.svg";
import iconProfile from "../../images/figma-icons/global/profile.svg";
import iconRadioButton from "../../images/figma-icons/global/radio-button.svg";
import iconSmartPhone from "../../images/figma-icons/global/smart-phone.svg";
import iconStar from "../../images/figma-icons/global/star.svg";
import iconSunglasses from "../../images/figma-icons/global/sunglasses.svg";
import iconVideo from "../../images/figma-icons/global/video.svg";

export const iconNames = [
  "add-circle",
  "add-item",
  "apple-1",
  "arrow-down",
  "arrow-left",
  "arrow",
  "balini",
  "checkmark",
  "doctor",
  "educational-hat",
  "free-food",
  "hamburger",
  "hide",
  "job",
  "list",
  "loading",
  "logout",
  "magnifier",
  "notification",
  "page-dot",
  "play",
  "plus-minus",
  "post-motor",
  "profile",
  "radio-button",
  "smart-phone",
  "star",
  "sunglasses",
  "video",
] as const;

export type IconName = (typeof iconNames)[number];

export const figmaIcons: Record<IconName, string> = {
  "add-circle": iconAddCircle,
  "add-item": iconAddItem,
  "apple-1": iconApple1,
  "arrow-down": iconArrowDown,
  "arrow-left": iconArrowLeft,
  "arrow": iconArrow,
  "balini": iconBalini,
  "checkmark": iconCheckmark,
  "doctor": iconDoctor,
  "educational-hat": iconEducationalHat,
  "free-food": iconFreeFood,
  "hamburger": iconHamburger,
  "hide": iconHide,
  "job": iconJob,
  "list": iconList,
  "loading": iconLoading,
  "logout": iconLogout,
  "magnifier": iconMagnifier,
  "notification": iconNotification,
  "page-dot": iconPageDot,
  "play": iconPlay,
  "plus-minus": iconPlusMinus,
  "post-motor": iconPostMotor,
  "profile": iconProfile,
  "radio-button": iconRadioButton,
  "smart-phone": iconSmartPhone,
  "star": iconStar,
  "sunglasses": iconSunglasses,
  "video": iconVideo,
};
