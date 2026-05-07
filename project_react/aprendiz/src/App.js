//Importar react
import React, { Component} from 'react'; 

import './App.css';
//styled mode
import "primereact/resources/themes/lara-light-cyan/theme.css";
//Importación de iconos
import 'primeicons/primeicons.css';
import { AprendizService } from './services/AprendizService.js';
//Importar componentes para la importación de tablas
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
//import { Component } from 'react';
//PANEL para mejorar como se ve el contenido
import { Panel } from 'primereact/panel';
//MENU BAR para crear el menú
import { Menubar } from 'primereact/menubar';
//Para ingresar los registros desde el frontend

import { Dialog } from 'primereact/dialog';
//INPU TEXT para escribir información.
import { InputText } from 'primereact/inputtext';
//FLOAT LABEL
import { FloatLabel } from 'primereact/floatlabel';
//Import para botón de envío de registros
import { Button } from 'primereact/button';
//Import TOAST
import { Toast } from 'primereact/toast';

        
        
        
//CONSTRUCTOR
export default class App extends Component {

  constructor(){
    super();//Llama o activa al constructor
    this.state={
      visible: false,
      aprendiz:{
      iduser: "",
      nomuser: "",
      apellido: "",
      email: "",
      },
    aprendices:[]};//Guardar los datos
    //MENU BAR: lista que va a servir para crear el menú.
    this.items=[
      {//Esto crea la lista, se usa para crear el menú bar
        label:"Nuevo",//label es el botón y en este aparecera Nuevo
        icon:"pi pi fw pi-user-plus",//Icono del botón
        command: ()=>  {this.ShowSaveDialog()}// command: ()=>  {alert('save')} muestra una alerta que dice save
        //command: ()=>  {this.ShowSaveDialog()} : Cuando el usuario haga clic en ese botón activa la función showsavedialog
      },
      {
        label:"Editar",
        icon:"pi pi fw pi-user-edit",
        command: ()=> {alert('Edited')}
      },
      {
        label:"Eliminar",
        icon:"pi pi fw pi-user-minus",
        command: ()=> {alert('Deleted')}
      }
    ];
    //Referencia a react
    this.Toast = React.createRef();
    this.aprendizService= new AprendizService();//Se crea el servicio para traer datos del Back-end
    this.save=this.save.bind(this);
  }
  //Se ejecuta cuando la pantalla ya cargo
  componentDidMount(){
    //Trae la lista de los aprendices get
    //then entonces guarda los datos
    this.aprendizService.getAll().then(data => this.setState({aprendices: data}))
    /*ShowSaveDialog(){
      this.setState(
        {
          visible:true,
            aprendiz:{
            iduser: null,
            nomuser: null,
            apellido: null,
            email: null,
          },
          aprendices:[],
        }
      )
    }*/
    }

    ShowSaveDialog(){
      this.setState(
        {
          visible:true,
          aprendiz:{
            iduser: "",
            nomuser: "",
            apellido: "",
            email: "",
          },
        }
      )
    }

      //Mostrar la información en pantalla
  //Modificaciones en el DataTable con panel
  //Tabla que recibe los datos guardados
  //Column muestra id y el que sigue muestra nombre,etc.

  //save metodo para guardar
  save(){
    //Para convertir el ID a número y no permita ingreso de string o cadena inicio
    const aprendizAenviar ={
      ...this.state.aprendiz,//los ... permite copiar o modificar datos sin afectar los originales
      iduser: Number(this.state.aprendiz.iduser)
    };
    //Para convertir el ID a número y no permita ingreso de string o cadena final
    this.aprendizService.save(aprendizAenviar).then(data=>{ 
      this.setState({
        visible:false
      });
     //console.log()
     // //Llamar al toast
      if (this.Toast.current) {
          this.Toast.current.show({
            severity:"success", summary:"Atención", detail:"Se guardo el registro correctamente"
        })
      }
      /*this.Toast.current.show({severity:"success", summary:"Atención", detail:"Se guardo el registro correctamente"})*/
      //Recarga la lista para ver el nuevo usuario
      this.aprendizService.getAll().then(data => this.setState({aprendices:data}));
      //captura el error si falla
    }).catch (error =>{
      console.error("Error al guardar: ", error);
      //Avisar si fallo
      if(this.Toast.current){
        this.Toast.current.show({
          severity: "error",
          summary: "Error",
          detail: "El servidor rechazo los datos"
        })
      }
    }
    )
      
    }

    render(){
    this.footer=(
        <div>
          <Button label="Guardar" icon="pi pi-check" onClick={this.save}/>
        </div>
      )
      //Llamar al toast
      if (!this.Toast) {this.Toast = React.createRef();}
     /* this.Toast=React.createRef();*/
    return(
      //Contenedor del menubar es el div
      //br es un salto de lineas
      //metemos el div en un float label
      //Footer para el botón submit
      
      <div style={{width:'70%', margin: '30px auto:0px'}}>
          <Menubar model={this.items}/>
          <br/>
        <Panel header= "Tabla Aprendices" style={{width:'70%', margin: '30px auto 0px'}}>
          <DataTable value={this.state.aprendices}>
            <Column field="iduser" header="ID"></Column> 
            <Column field="nomuser" header="Nombres"></Column>
            <Column field="apellido" header="Apellido"></Column>
            <Column field="email" header="Email"></Column>
          </DataTable>
        </Panel>
        <Dialog header="Aprendices" visible={this.state.visible} style={{ width: '400px' }} footer={this.footer} modal={true}
        onHide= {()=>this.setState({visible:false})}>
        
          <FloatLabel>
            <div className="p-float-label">
              <InputText 
                style={{width: "100%"}} value={this.state.aprendiz.iduser} id='iduser' onChange={(e) => {
                let val = e.target.value;
                this.setState((prevState)=>
                {let aprendiz = Object.assign({}, prevState.aprendiz);
                aprendiz.iduser = val;
                return {aprendiz};
                });
              }}
            />
            <label htmlFor="iduser">Id usuario</label>
          </div>
        </FloatLabel><br/>

        <FloatLabel><div className="p-float-label">
          <InputText style={{width: "100%"}} value={this.state.aprendiz.email} id="email" onChange={(e) => {
            let val = e.target.value;
            this.setState((prevState)=>
              {let aprendiz = Object.assign({}, prevState.aprendiz);
              aprendiz.email = val;
              return {aprendiz};
              });
            }}
          />
          <label htmlFor="email">Email</label>
        </div>
        </FloatLabel><br/>
        <FloatLabel><div className="p-float-label">
          <InputText style={{width: "100%"}} value={this.state.aprendiz.nomuser} id="nomuser" onChange={(e) => {
            let val = e.target.value;
            this.setState((prevState)=>
              {let aprendiz = Object.assign({}, prevState.aprendiz);
              aprendiz.nomuser = val;
              return {aprendiz};
              });
            }}
          />
          <label htmlFor="nomuser">Nombres</label>
        </div>
        </FloatLabel><br/>
        <FloatLabel><div className="p-float-label">
          <InputText style={{width: "100%"}} value={this.state.aprendiz.apellido} id="apellido" onChange={(e) => {
            let val = e.target.value;
            this.setState((prevState)=>
              {let aprendiz = Object.assign({}, prevState.aprendiz);
              aprendiz.apellido = val;
              return {aprendiz};
              });
            }}
          />
          <label htmlFor="apellido">Apellidos</label>
        </div>
        </FloatLabel><br/>
      </Dialog>
      <Toast ref={this.Toast}/>
      </div>
    )
  } 
}