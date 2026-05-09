//Importa lo que contenga axios
import axios from 'axios';
//Crea la conexión con el backend
export class AprendizService{
    baseUrl="http://localhost:8080/aprendiz";
    getAll(){
        return axios.get(this.baseUrl + "/mostrar").then(res=>res.data);
    }
    //Logica para el botón
    save(aprendiz){
        //Si iduser tiene valor, intenta editar. Si esta vacio, crea un nuevo
        let ruta = (aprendiz.iduser) ? "/modificar" : "/nuevo";
        //Sumar la barra
        return axios.post(this.baseUrl + ruta, aprendiz).then(res=>res.data);
    }
}