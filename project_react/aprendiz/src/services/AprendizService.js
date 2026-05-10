//Importa lo que contenga axios
import axios from 'axios';
//Crea la conexión con el backend
export class AprendizService{
    baseUrl="http://localhost:8080/aprendiz";
    //Actualizar/editar
    getAll(){
        return axios.get(this.baseUrl + "/mostrar").then(res=>res.data);
    }
    //Logica para el botón
    //Guardar
    save(aprendiz){
        //Sumar la barra
        return axios.post(this.baseUrl +"/nuevo", aprendiz).then(res=>res.data);
    }
    //Eliminar
    delete(iduser){
        return axios.post(this.baseUrl + "/delete/" + iduser).then(res=>res.data);
    }
}