import './FileStyle.scss'

export default function FilePage({ data }) {
    return (
        <div className="file-page">
            <iframe
                src={data.url}
                className="file-page__iframe"
                title="Документ"
            />
        </div>
    );
}