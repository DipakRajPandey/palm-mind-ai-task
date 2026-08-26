import {io} from "socket.io-client"
export function connectionIo(){
    return io("http://localhost:8080", {
  withCredentials: true
});
}