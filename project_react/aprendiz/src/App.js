//Importar react
import React, { Component} from 'react'; 

import './App.css';
//styled mode
import "primereact/resources/themes/md-dark-indigo/theme.css";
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
      iduser: null,
      nomuser: null,
      apellido: null,
      email: null,
      },
    //MENU BAR: lista que va a servir para crear el menú.
    //aqui se guarda el aprendiz seleccioando en editar
    aprendizSeleccionado: null
    };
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
        command: ()=> {this.showEditDialog()}//this.showEditDialog():Cuando el usuario haga clic en ese botón activa la función showEditdialog
      },
      {
        label:"Eliminar",
        icon:"pi pi fw pi-user-minus",
        command: ()=> {this.delete()}//this.showDeletedDialog():Cuando el usuario haga clic en ese botón activa la función showDeleteddialog
      }
    ];

    this.aprendizService= new AprendizService();//Se crea el servicio para traer datos del Back-end
    this.save=this.save.bind(this);
    this.footer=(
        <div>
          <Button label="Guardar" icon="pi pi-check" onClick={this.save}/>
        </div>
      )
    this.Toast = React.createRef();//Referencia a react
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
  //save metodo guardar inicio
    save(){
    this.aprendizService.save(this.state.aprendiz).then(data=>{
      this.setState(
        {
          visible:true,
          aprendiz:{
            iduser: null,
            nomuser: null,
            apellido: null,
            email: null
          }
        })
        this.Toast.current.show({severity:"success", summary:"Atención!", detail: "Se guardo el registro correctamente"});
        this.aprendizService.getAll().then(data=> this.setState({aprendices: data}))
    })
      
    }
    //save metodo de guardar final.
//Metodo para borrar inicio
    delete(){
      //Ventana de confirmación,es una buena practica y por seguridad
      if(window.confirm("¿Desea eliminar el registro?")){
        this.aprendizService.delete(this.state.aprendizSeleccionado.iduser).then(data=>{
           this.Toast.current.show({severity:"success", summary:"Atención!", detail: "Se borro el registro correctamente"});
        this.aprendizService.getAll().then(data=> this.setState({aprendices: data}))
        })
      }
    }
//Metodo para borrar final
    render(){
      //Llamar al toast
    return(
      //Contenedor del menubar es el div
      //br es un salto de lineas
      //metemos el div en un float label
      //Footer para el botón submit
      //selectionMode= "single" permite sseleccionar una fila(para la función editar)
      //selection={this.state.aprendizSeleccionado} guarda la fila aqui(para la función editar)
      //onSelectionChange={e =>this.setState({aprendizSeleccionado:e.value})}: Actualiza el estado al hacer clic
      //dataKey="iduser": Identificador único
      // metaKeySelection = {false}: Para que seleccione con un clic
      <div style={{width:'70%', margin: '30px auto:0px'}}>
          <Menubar model={this.items}/>
          <br/>
        <Panel header= "Gestión de Aprendices" style={{width:'70%', margin: '30px auto 0px'}}>
          <DataTable value={this.state.aprendices} paginator rows={5} rowsPerPageOptions={[5, 10, 25, 50]}
            selectionMode= "single" 
            selection={this.state.aprendizSeleccionado}
            onSelectionChange={e =>this.setState({aprendizSeleccionado:e.value})}
            dataKey="iduser">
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
    );}
    //Guardar
    ShowSaveDialog(){
      this.setState(
        {
          visible:true,
          aprendiz:{
            iduser: null,
            nomuser: null,
            apellido: null,
            email: null,
          },
        }
      )
    }
    //Edit inicio
    //Editar
    showEditDialog(){
      this.setState(
        {
          visible:true,
          aprendiz:{
            iduser: this.state.aprendizSeleccionado.iduser,//Lo seleccionado lo tome y permita editarlo
            nomuser: this.state.aprendizSeleccionado.nomuser,
            apellido: this.state.aprendizSeleccionado.apellido,
            email: this.state.aprendizSeleccionado.email,
          },
        }
      )
    }
    //Edit final 
}