import React from "react";
import { View, Text, Image, ScrollView } from "react-native";
import { estilos } from "../styleSheet/estilos";

function Viagens() {
  let img1 = require("../Img/viagens01.png");
  let img2 = require("../Img/viagens02.png");
  let autor = "Talissa Ebsen";
  let data = "22/05/2026";

  return (
    <View style={estilos.Tela_fundo}>
      <View style={estilos.Tela_Cab}>
        <Image source={img1} style={estilos.Tela_Cab_Imagem} />
        <View style={estilos.Tela_Cab_Texto}>
          <Text style={estilos.Tela_Cab_SubTitulo}>Viagens</Text>
          <Text style={estilos.Tela_Cab_Titulo}>Curiosidades</Text>
        </View>
      </View>
      <ScrollView style={estilos.Tela_Corpo}>
        <Text style={estilos.Tela_SubTitulo}>Introducao:</Text>
        <Text style={estilos.Tela_Texto}>Viajar e uma forma de aprender com o mundo real. Cada destino apresenta novas paisagens, costumes e sabores, tornando cada experiencia unica e inesquecivel.</Text>
        <Text style={estilos.Tela_SubTitulo}>Origens</Text>
        <Text style={estilos.Tela_Texto}>As viagens existem desde a Antiguidade, primeiro por comercio, exploracao e religiao. Com o desenvolvimento dos transportes, viajar passou a ser tambem lazer e descoberta cultural.</Text>
        <Text style={estilos.Tela_SubTitulo}>Curiosidades</Text>
        <Image source={img2} style={estilos.Tela_ImagemCorpo} />
        <Text style={estilos.Tela_Texto}>Hoje, destinos historicos, praias e cidades cosmopolitas estao entre os favoritos. Alem do descanso, as viagens ampliam a visao de mundo e criam memorias que acompanham a vida toda.</Text>
      </ScrollView>
      <View style={estilos.Tela_Rodape}>
        <Text style={estilos.Tela_TextoRodape}>{autor}</Text>
        <Text style={estilos.Tela_TextoRodape}>{data}</Text>
      </View>
    </View>
  );
}

export default Viagens;
