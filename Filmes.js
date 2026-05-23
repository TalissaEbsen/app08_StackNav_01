import React from "react";
import { View, Text, Image, ScrollView } from "react-native";
import { estilos } from "../styleSheet/estilos";

function Filmes() {
  let img1 = require("../Img/filmes01.jpg");
  let img2 = require("../Img/filmes02.jpeg");
  let autor = "Talissa Ebsen";
  let data = "22/05/2026";

  return (
    <View style={estilos.Tela_fundo}>
      <View style={estilos.Tela_Cab}>
        <Image source={img1} style={estilos.Tela_Cab_Imagem} />
        <View style={estilos.Tela_Cab_Texto}>
          <Text style={estilos.Tela_Cab_SubTitulo}>Filmes</Text>
          <Text style={estilos.Tela_Cab_Titulo}>Curiosidades</Text>
        </View>
      </View>
      <ScrollView style={estilos.Tela_Corpo}>
        <Text style={estilos.Tela_SubTitulo}>Introducao:</Text>
        <Text style={estilos.Tela_Texto}>Os filmes unem entretenimento, arte e tecnologia. Eles contam historias que emocionam, ensinam e inspiram, alem de refletirem culturas e momentos historicos de diferentes epocas.</Text>
        <Text style={estilos.Tela_SubTitulo}>Origens</Text>
        <Text style={estilos.Tela_Texto}>O cinema surgiu no fim do seculo dezenove com os irmaos Lumiere. No inicio, os filmes eram curtos e sem som. Com o passar dos anos, vieram o cinema sonoro, a cor e os efeitos especiais modernos.</Text>
        <Text style={estilos.Tela_SubTitulo}>Curiosidades</Text>
        <Image source={img2} style={estilos.Tela_ImagemCorpo} />
        <Text style={estilos.Tela_Texto}>Muitos filmes famosos foram baseados em livros e fatos reais. Hoje, franquias de aventura, animacao e suspense movimentam bilhoes e aproximam pessoas do mundo inteiro.</Text>
      </ScrollView>
      <View style={estilos.Tela_Rodape}>
        <Text style={estilos.Tela_TextoRodape}>{autor}</Text>
        <Text style={estilos.Tela_TextoRodape}>{data}</Text>
      </View>
    </View>
  );
}

export default Filmes;
