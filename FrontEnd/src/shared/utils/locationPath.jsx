export default function locationPath(location){
    location = location.split("/");
    location[0] = "Home";
    const path = [];
    for(let i = 0 ; i<location.length ; i++){
        path.push(<span>{location[i]}</span>);
        if(i < location.length - 1){
            path.push(<span> / </span>);
        }
    }
    return path;
} 