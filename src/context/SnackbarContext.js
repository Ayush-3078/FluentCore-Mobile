import { useAppTheme } from "@/context/ThemeContext";import React, { createContext, useContext, useState, useCallback } from "react";
import { Snackbar } from "react-native-paper";


const SnackbarContext = createContext({
  showSnackbar: (message, type = "error") => {}
});

export const useSnackbar = () => useContext(SnackbarContext);

export const SnackbarProvider = ({ children }) => {const { colors } = useAppTheme();
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState("");
  const [type, setType] = useState("error"); // "error" | "success" | "info"

  const showSnackbar = useCallback((msg, msgType = "error") => {
    setMessage(msg);
    setType(msgType);
    setVisible(true);
  }, []);

  const onDismissSnackBar = useCallback(() => {
    setVisible(false);
  }, []);

  const getBackgroundColor = () => {
    switch (type) {
      case "success":
        return colors.success;
      case "info":
        return colors.primary;
      case "error":
      default:
        return colors.danger;
    }
  };

  return (
    <SnackbarContext.Provider value={{ showSnackbar }}>
      {children}
      <Snackbar
        visible={visible}
        onDismiss={onDismissSnackBar}
        duration={3000}
        style={{ backgroundColor: getBackgroundColor() }}
        action={{
          label: "Close",
          onPress: onDismissSnackBar,
          textColor: colors.white
        }}>
        
        {message}
      </Snackbar>
    </SnackbarContext.Provider>);

};