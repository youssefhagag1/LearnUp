export default function progressBar(progress) {
    const color = progress < 50 ? 'bg-danger' : (progress < 80 ? 'bg-warning' : 'bg-success');
    return (
        <div className="progress p-0 bg-white">
            <div className={`progress-bar bg-white ${color}`} role="progressbar" style={{ width: `${progress}%` }} aria-valuenow={progress} aria-valuemin="0" aria-valuemax="100">{progress}%</div>
        </div>
    );
}