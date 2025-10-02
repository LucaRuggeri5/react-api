import { useState, useEffect } from "react";
import ActressCard from "./ActressCard";

export default function ActressList() {
    const [actress, setActress] = useState([]);

    function fetchActress() {
        axios.get("https://lanciweb.github.io/demo/api/actresses/")
            .then((res) => setActress(res.data))
            .catch(error => console.log(error)
            )
    }

    useEffect(() => {
        fetchActress()
    }, [])

    return (
        <div className="container">
            <h1>Lista migliori attrici Hollywood</h1>
            <div className="actress">
                {actress.map((attrici) => (
                    <ActressCard
                        key={attrici.id}
                        attrici={attrici}
                    />
                ))}
            </div>
        </div>
    );
}
