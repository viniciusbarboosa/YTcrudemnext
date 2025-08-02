'use client'
import { useEffect, useState } from "react";
import axios from "axios";
import { Container, Typography, Button, Dialog, DialogContent, DialogContentText, TextField, DialogTitle, DialogActions } from "@mui/material";
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

export default function Home() {
  const [produtos, setProdutos] = useState([]);
  const [dialogAberto, setDialogAberto] = useState(false);
  const [modoEdicao, setModoEdicao] = useState(false);
  const [produtoAtual, setProdutoAtual] = useState({
    id: 0,
    nome: '',
    descricao: '',
    preco: 0
  });

  function abrirDialogAdicionar() {
    setModoEdicao(false);
    setProdutoAtual({
      id: '',
      nome: '',
      descricao: '',
      preco: ''
    })
    setDialogAberto(true);
  }

  function abrirDialogEditar(produto) {
    setModoEdicao(true);
    setProdutoAtual({
      id: produto.id,
      nome: produto.nome,
      descricao:produto.descricao,
      preco: produto.preco
    })
    setDialogAberto(true);
  }

  function fecharDialog() {
    setDialogAberto(false);
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setProdutoAtual(prev => ({
      ...prev, [name]: value
    }))
  }

  async function salvarProduto() {

    if (modoEdicao) {
      //EDITAR PRODUTO
      await axios.put(`/api/produtos/${produtoAtual.id}`, {
        nome: produtoAtual.nome,
        preco: Number(produtoAtual.preco),
        descricao: produtoAtual.descricao
      })
    } else {
      await axios.post(`/api/produtos`, {
        nome: produtoAtual.nome,
        preco: Number(produtoAtual.preco),
        descricao: produtoAtual.descricao
      })
    }

    fecharDialog();
    getProdutos();

  }

  const getProdutos = async () => {
    const res = await axios.get('/api/produtos');
    console.log(res);
    setProdutos(res.data);
  }

  const deletarProduto = async (id) => {
    await axios.delete(`/api/produtos/${id}`);
    getProdutos();
  }

  useEffect(() => {
    getProdutos()
  }, [])

  return (
    <Container>
      <Typography variant="h6" sx={{ p: 2 }}>CRUD PRODUTOS</Typography>
      <Button variant="contained" color="success" onClick={abrirDialogAdicionar}>Adicionar</Button>



      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>

            <TableRow>
              <TableCell align="right">Nome</TableCell>
              <TableCell align="right">Preço</TableCell>
              <TableCell align="right">Descrição</TableCell>
              <TableCell align="right">Ação</TableCell>
            </TableRow>

          </TableHead>
          <TableBody>
            {produtos.map((produto) => (
              <TableRow
                key={produto.id}
                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
              >
                <TableCell align="right">{produto.nome}</TableCell>
                <TableCell align="right">{produto.preco}</TableCell>
                <TableCell align="right">{produto.descricao}</TableCell>
                <TableCell align="right">
                  <Button variant="contained" onClick={() => {
                    abrirDialogEditar(produto)
                  }}>Editar</Button>
                  <Button variant="contained" color="error" onClick={() => {
                    deletarProduto(produto.id)
                  }}>Deletar</Button>
                </TableCell>
              </TableRow>
            ))}

          </TableBody>
        </Table>
      </TableContainer>

      {/*DIALOG*/}
      <Dialog open={dialogAberto}
        onClose={fecharDialog}
      >
        <DialogTitle>
          {modoEdicao ? "EDITAR" : 'ADICIONAR'}
        </DialogTitle>

        <DialogContent >
          <TextField label="Nome" variant="outlined" name="nome" value={produtoAtual.nome} onChange={handleChange} fullWidth sx={{ mt: 1 }} />
          <TextField label="Preço" variant="outlined" name="preco" value={produtoAtual.preco} onChange={handleChange} fullWidth sx={{ mt: 1 }} type="number" />
          <TextField label="Descrição" variant="outlined" name="descricao" value={produtoAtual.descricao} onChange={handleChange} fullWidth sx={{ mt: 1 }} />
        </DialogContent>

        <DialogActions>
          <Button onClick={fecharDialog} >
            Cancelar
          </Button>
          <Button onClick={salvarProduto} variant="contained">
            {modoEdicao ? 'Editar' : 'Salvar'}
          </Button>
        </DialogActions>

      </Dialog>
    </Container>
  );
}
