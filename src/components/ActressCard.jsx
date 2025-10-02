export default function ActressCard(props) {

    const { attrici } = props;

    return (
        <div className="actress-card" >
            <div className="actress-image">
                <img src={attrici.image} alt={attrici.name} />
            </div>
            <div className="actress-info">
                <h3 className="actress-name">{attrici.name}</h3>
                <p className="actress-birth">{attrici.birth_year}</p>
                <p className="actress-nation">{attrici.nationality}</p>
                <p className="actress-awards">{attrici.awards}</p>
                <p className="actress-bio">{attrici.biography}</p>
            </div>
        </div>
    )
}