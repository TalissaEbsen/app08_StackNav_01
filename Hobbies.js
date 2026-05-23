import React from "react";
import { View, Text, Image, ScrollView } from "react-native";
import { estilos } from "../styleSheet/estilos";

function Hobbies() {
  let img1 = require("../Img/hobbies01.jpg");
  let img2 = require("../Img/hobbies02.png");
  let autor = "Talissa Ebsen";
  let data = "22/05/2026";

  return (
    <View style={estilos.Tela_fundo}>
      <View style={estilos.Tela_Cab}>
        <Image source={img1} style={estilos.Tela_Cab_Imagem} />
        <View style={estilos.Tela_Cab_Texto}>
          <Text style={estilos.Tela_Cab_SubTitulo}>Hobbies</Text>
          <Text style={estilos.Tela_Cab_Titulo}>Curiosidades</Text>
        </View>
      </View>
      <ScrollView style={estilos.Tela_Corpo}>
        <Text style={estilos.Tela_SubTitulo}>Introducao:</Text>
        <Text style={estilos.Tela_Texto}>Hobbies sao atividades feitas no tempo livre para relaxar, aprender e se divertir. Eles ajudam a reduzir o estresse e melhoram a qualidade de vida, alem de fortalecer a criatividade e o foco.</Text>
        <Text style={estilos.Tela_SubTitulo}>Origens</Text>
        <Text style={estilos.Tela_Texto}>O termo hobby ficou popular na Inglaterra no seculo dezenove para definir ocupacoes pessoais feitas por prazer. Com o tempo, os hobbies passaram a ser vistos como parte importante da rotina e do bem-estar.</Text>
        <Text style={estilos.Tela_SubTitulo}>Curiosidades</Text>
        <Image source={img2} style={estilos.Tela_ImagemCorpo} />
        <Text style={estilos.Tela_Texto}>Alguns hobbies simples, como leitura, musica, fotografia ou jardinagem, podem melhorar a memoria, a concentracao e ate as relacoes sociais, porque conectam pessoas com interesses parecidos.</Text>
      </ScrollView>
      <View style={estilos.Tela_Rodape}>
        <Text style={estilos.Tela_TextoRodape}>{autor}</Text>
        <Text style={estilos.Tela_TextoRodape}>{data}</Text>
      </View>
    </View>
  );
}

export default Hobbies;
