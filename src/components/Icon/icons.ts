// Figma icon assets (ADS Components - RTL -> Icon page, Global Icons set),
// harvested via Copy-as-SVG and cleaned (guide rects removed).
// Names are the Figma layer names in kebab-case.
import iconActivity from "../../images/figma-icons/global/activity.svg";
import iconAddCircle from "../../images/figma-icons/global/add-circle.svg";
import iconAddItem from "../../images/figma-icons/global/add-item.svg";
import iconAddon from "../../images/figma-icons/global/addon.svg";
import iconApple1 from "../../images/figma-icons/global/apple-1.svg";
import iconArrowDown from "../../images/figma-icons/global/arrow-down.svg";
import iconArrowLeft from "../../images/figma-icons/global/arrow-left.svg";
import iconArrow from "../../images/figma-icons/global/arrow.svg";
import iconBalini from "../../images/figma-icons/global/balini.svg";
import iconBookmark2 from "../../images/figma-icons/global/bookmark-2.svg";
import iconChart from "../../images/figma-icons/global/chart.svg";
import iconCheckmark from "../../images/figma-icons/global/checkmark.svg";
import iconClock from "../../images/figma-icons/global/clock.svg";
import iconClub from "../../images/figma-icons/global/club.svg";
import iconCompare from "../../images/figma-icons/global/compare.svg";
import iconCup from "../../images/figma-icons/global/cup.svg";
import iconDanger from "../../images/figma-icons/global/danger.svg";
import iconDoctor from "../../images/figma-icons/global/doctor.svg";
import iconDormitory from "../../images/figma-icons/global/dormitory.svg";
import iconDrink2 from "../../images/figma-icons/global/drink-2.svg";
import iconEducationalHat from "../../images/figma-icons/global/educational-hat.svg";
import iconFreeFood from "../../images/figma-icons/global/free-food.svg";
import iconGame from "../../images/figma-icons/global/game.svg";
import iconGiveDocument from "../../images/figma-icons/global/give-document.svg";
import iconHambuger from "../../images/figma-icons/global/hambuger.svg";
import iconHamburger from "../../images/figma-icons/global/hamburger.svg";
import iconHandScroll from "../../images/figma-icons/global/hand-scroll.svg";
import iconHide from "../../images/figma-icons/global/hide.svg";
import iconHome from "../../images/figma-icons/global/home.svg";
import iconicons8Pdf3 from "../../images/figma-icons/global/icons8-pdf-3.svg";
import iconicons8Xls1 from "../../images/figma-icons/global/icons8-xls-1.svg";
import iconJob from "../../images/figma-icons/global/job.svg";
import iconList from "../../images/figma-icons/global/list.svg";
import iconLoading from "../../images/figma-icons/global/loading.svg";
import iconLogin from "../../images/figma-icons/global/login.svg";
import iconLogout from "../../images/figma-icons/global/logout.svg";
import iconMagnifier from "../../images/figma-icons/global/magnifier.svg";
import iconNotification from "../../images/figma-icons/global/notification.svg";
import iconPageDot from "../../images/figma-icons/global/page-dot.svg";
import iconPercent from "../../images/figma-icons/global/percent.svg";
import iconPlay from "../../images/figma-icons/global/play.svg";
import iconPlusMinus from "../../images/figma-icons/global/plus-minus.svg";
import iconPostMotor from "../../images/figma-icons/global/post-motor.svg";
import iconPrint from "../../images/figma-icons/global/print.svg";
import iconProfile from "../../images/figma-icons/global/profile.svg";
import iconRadioButton from "../../images/figma-icons/global/radio-button.svg";
import iconRetry from "../../images/figma-icons/global/retry.svg";
import iconShop from "../../images/figma-icons/global/shop.svg";
import iconSmartPhone from "../../images/figma-icons/global/smart-phone.svg";
import iconStar from "../../images/figma-icons/global/star.svg";
import iconSunglasses from "../../images/figma-icons/global/sunglasses.svg";
import iconTarazo from "../../images/figma-icons/global/tarazo.svg";
import iconUniFood from "../../images/figma-icons/global/uni-food.svg";
import iconUserSearch from "../../images/figma-icons/global/user-search.svg";
import iconVideo from "../../images/figma-icons/global/video.svg";
import iconWallet from "../../images/figma-icons/global/wallet.svg";
import iconWeight from "../../images/figma-icons/global/weight.svg";

export const iconNames = [
  "activity",
  "add-circle",
  "add-item",
  "addon",
  "apple-1",
  "arrow-down",
  "arrow-left",
  "arrow",
  "balini",
  "bookmark-2",
  "chart",
  "checkmark",
  "clock",
  "club",
  "compare",
  "cup",
  "danger",
  "doctor",
  "dormitory",
  "drink-2",
  "educational-hat",
  "free-food",
  "game",
  "give-document",
  "hambuger",
  "hamburger",
  "hand-scroll",
  "hide",
  "home",
  "icons8-pdf-3",
  "icons8-xls-1",
  "job",
  "list",
  "loading",
  "login",
  "logout",
  "magnifier",
  "notification",
  "page-dot",
  "percent",
  "play",
  "plus-minus",
  "post-motor",
  "print",
  "profile",
  "radio-button",
  "retry",
  "shop",
  "smart-phone",
  "star",
  "sunglasses",
  "tarazo",
  "uni-food",
  "user-search",
  "video",
  "wallet",
  "weight",
] as const;

export type IconName = (typeof iconNames)[number];

export const figmaIcons: Record<IconName, string> = {
  "activity": iconActivity,
  "add-circle": iconAddCircle,
  "add-item": iconAddItem,
  "addon": iconAddon,
  "apple-1": iconApple1,
  "arrow-down": iconArrowDown,
  "arrow-left": iconArrowLeft,
  "arrow": iconArrow,
  "balini": iconBalini,
  "bookmark-2": iconBookmark2,
  "chart": iconChart,
  "checkmark": iconCheckmark,
  "clock": iconClock,
  "club": iconClub,
  "compare": iconCompare,
  "cup": iconCup,
  "danger": iconDanger,
  "doctor": iconDoctor,
  "dormitory": iconDormitory,
  "drink-2": iconDrink2,
  "educational-hat": iconEducationalHat,
  "free-food": iconFreeFood,
  "game": iconGame,
  "give-document": iconGiveDocument,
  "hambuger": iconHambuger,
  "hamburger": iconHamburger,
  "hand-scroll": iconHandScroll,
  "hide": iconHide,
  "home": iconHome,
  "icons8-pdf-3": iconicons8Pdf3,
  "icons8-xls-1": iconicons8Xls1,
  "job": iconJob,
  "list": iconList,
  "loading": iconLoading,
  "login": iconLogin,
  "logout": iconLogout,
  "magnifier": iconMagnifier,
  "notification": iconNotification,
  "page-dot": iconPageDot,
  "percent": iconPercent,
  "play": iconPlay,
  "plus-minus": iconPlusMinus,
  "post-motor": iconPostMotor,
  "print": iconPrint,
  "profile": iconProfile,
  "radio-button": iconRadioButton,
  "retry": iconRetry,
  "shop": iconShop,
  "smart-phone": iconSmartPhone,
  "star": iconStar,
  "sunglasses": iconSunglasses,
  "tarazo": iconTarazo,
  "uni-food": iconUniFood,
  "user-search": iconUserSearch,
  "video": iconVideo,
  "wallet": iconWallet,
  "weight": iconWeight,
};
