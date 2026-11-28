import { useEffect } from "react";
import { toaster } from "./components/Toast";

import "./App.css";

function App() {
  useEffect(() => {
    toaster.success("Изменения сохранены");
    toaster.error("Не удалось отправить", {
      description: "Проверьте соединение",
    });
    toaster.warning("Скоро закончится место");
    toaster.info("Доступна новая версия");
    toaster.loading("Загружаем…");
  }, []);

  return <div>App component</div>;
}

export default App;
