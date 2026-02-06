import { Loading } from "notiflix/build/notiflix-loading-aio";
import { Notify } from "notiflix/build/notiflix-notify-aio";
// Initialize Loading settings
Loading.init({
  svgColor: "#076AFE",
});

// Initialize Notify settings
Notify.init({
  clickToClose: true,
  position: "right-top",
  timeout: 10000,
});

// Alert utility for notifications and confirmation dialogs
export const Alert = {
  success: (message = "Success") => {
    Notify.success(message);
  },
  warning: (message = "Warning") => {
    Notify.warning(message);
  },
  info: (message = "Info") => {
    Notify.info(message);
  },
  error: (message = "Error") => {
    Notify.failure(message);
  },
};
