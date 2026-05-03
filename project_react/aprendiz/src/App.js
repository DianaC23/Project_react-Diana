import './App.css';
//styled mode
import "primereact/resources/themes/lara-light-cyan/theme.css";
//Importación de iconos
import 'primeicons/primeicons.css';
import { AprendizService } from './services/AprendizService.js';
//Importar componentes para la importación de tablas
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Component } from 'react';
//PANEL para mejorar como se ve el contenido
import { Panel } from 'primereact/panel';
//CONSTRUCTOR
export default class App extends Component{
  constructor(){
    super();//Llama o activa al constructor
    this.state={};//Guardar los datos
    this.aprendizService= new AprendizService();//Se crea el servicio para traer datos del Back-end
  }
  //Se ejecuta cuando la pantalla ya cargo
  componentDidMount(){
    //Trae la lista de los aprendices get
    //then entonces guarda los datos
    this.aprendizService.getAll().then(data => this.setState({aprendices: data}))
  }
  //Mostrar la información en pantalla
  //Modificaciones en el DataTable con panel
  //Tabla que recibe los datos guardados
  //Column muestra id y el que sigue muestra nombre,etc.
  render(){
    return(
      <Panel header= "Tabla Aprendices" style={{width:'70%', margin: '30px auto:0px'}}>
      <Column field='iduser' header="ID"></Column> 
     < DataTable value={this.state.aprendices}>
      <Column field='iduser' header="ID"></Column>
      <Column field='nomuser' header="Nombres"></Column>
      <Column field='apellido' header="Apellido"></Column>
      <Column field='email' header="Email"></Column>
     </DataTable>
      </Panel>
    )
  }
}