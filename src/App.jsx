import s from "./App.module.css";
import ListGroup from "./components/ListGroup.jsx";

function App() {
  let items = [
    {
      id: "01",
      strana: "Франция",
      stolica: "Париж",
    },
    {
      id: "02",
      strana: "Испания",
      stolica: "Барселона",
    },
    {
      id: "03",
      strana: "Италия",
      stolica: "Рим",
    },
    {
      id: "04",
      strana: "Чехия",
      stolica: "Прага",
    },
    {
      id: "05",
      strana: "Польша",
      stolica: "Варшава",
    },
    {
      id: "06",
      strana: "Венгрия",
      stolica: "Будапешт",
    },
    {
      id: "07",
      strana: "Великобритания",
      stolica: "Лондон",
    },
    {
      id: "08",
      strana: "Украина",
      stolica: "Киев",
    },
  ];
  return (
    <>
      <div className={s.container}>
        <ListGroup items={items} heading="Столицы Европы" />
      </div>
    </>
  );
}
export default App;
