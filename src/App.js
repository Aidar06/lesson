import { useEffect, useState } from "react";
import Login from "./Login";
import FilePage from "./FilePage";

function App() {
    const [data, setData] = useState(null);
    const [access, setAccess] = useState(false);

    // поддержка и /1 и /lesson/1
    const path = window.location.pathname.split("/");
    const id = path[2] || path[1];
    console.log(id);

    useEffect(() => {
        if (!id) return;

        fetch(`https://x8ki-letl-twmt.n7.xano.io/api:X8-e2j1w/lesson/${id}`)
            .then(res => res.json())
            .then(json => setData(json))
            .catch(err => console.log(err));
    }, [id]);

    if (!id) return <p>Неверная ссылка</p>;
    if (!data) return <p>Загрузка...</p>;

    if (!access) return <Login data={data} onSuccess={() => setAccess(true)} />;

    return <FilePage data={data} />;
}

export default App;