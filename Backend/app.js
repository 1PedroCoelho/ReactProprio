import express from 'express'; //importa módulo express
import { engine } from 'express-handlebars';
//importar modulo mysql
import mysql from 'mysql2'

const app = express();

//add bootstrap

app.use('/bootstrap', express.static('./node_modules/bootstrap/dist'))
//add css
app.use('/css', express.static('./css'))

//config express handlebars
app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', './views');

// configuração conexão banco
const conexao = mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'12345678',
    database:'projeto'
})

//Teste de conexão banco
conexao.connect(function(erro){
    if(erro) throw erro
    console.log("Conexão com sucesso")
})


//Rota principal
app.get('/', function (req, res) {
    res.render('formulario')
})


//servidor
app.listen(8080)