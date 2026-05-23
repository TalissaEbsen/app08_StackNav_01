import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { estilos } from "../styleSheet/estilos";
import { useNavigation } from "@react-navigation/native";

function Principal() {
  let img1 = require("../Img/fig01.png");
  let autor = "Talissa Ebsen";
  let data = "22/05/2026";
  const nav = useNavigation();

  function acessaTela(Tela) {
    if (Tela === "H") nav.navigate("Hobbies");
    else if (Tela === "F") nav.navigate("Filmes");
    else if (Tela === "V") nav.navigate("Viagens");
  }

  return (
    <View style={estilos.Tela_Principal_fundo}>
      <View style={estilos.Tela_Principal_Cab}>
        <Text style={estilos.Tela_Principal_SubTitulo1}>Tela Principal</Text>
        <Text style={estilos.Tela_Principal_Titulo}>Stack Navigation</Text>
        <Text style={estilos.Tela_Principal_SubTitulo2}>DSV Mobile</Text>
        <Image source={img1} style={estilos.Tela_Principal_Imagem} />
      </View>
      <View style={estilos.Tela_Principal_Corpo}>
        <Text style={estilos.Tela_Principal_Curiosidades}>Curiosidades</Text>
        <TouchableOpacity style={estilos.Tela_Principal_Botoes} onPress={() => acessaTela("H")}>
          <Text style={estilos.Tela_Principal_TextoBotao}>Hobbies</Text>
        </TouchableOpacity>
        <TouchableOpacity style={estilos.Tela_Principal_Botoes} onPress={() => acessaTela("F")}>
          <Text style={estilos.Tela_Principal_TextoBotao}>Filmes</Text>
        </TouchableOpacity>
        <TouchableOpacity style={estilos.Tela_Principal_Botoes} onPress={() => acessaTela("V")}>
          <Text style={estilos.Tela_Principal_TextoBotao}>Viagens</Text>
        </TouchableOpacity>
      </View>
      <View style={estilos.Tela_Principal_Rodape}>
        <Text>{autor}</Text>
        <Text>{data}</Text>
      </View>
    </View>
  );
}

export default Principal;
