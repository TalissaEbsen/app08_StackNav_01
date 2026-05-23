import { StyleSheet } from "react-native";

export const estilos = StyleSheet.create({
  Tela_Principal_fundo: { flex: 1, backgroundColor: "lightgray", padding: 10 },
  Tela_Principal_Cab: { backgroundColor: "white", alignItems: "center", paddingTop: 20, paddingBottom: 12, borderTopLeftRadius: 18, borderTopRightRadius: 18 },
  Tela_Principal_SubTitulo1: { fontSize: 22, color: "black", marginBottom: 2 },
  Tela_Principal_Titulo: { fontSize: 40, color: "black", marginBottom: 2 },
  Tela_Principal_SubTitulo2: { fontSize: 16, color: "black", marginBottom: 10 },
  Tela_Principal_Corpo: { backgroundColor: "white", alignItems: "center", paddingTop: 12, paddingBottom: 20, flex: 1, justifyContent: "flex-start" },
  Tela_Principal_Imagem: { width: 240, height: 240, resizeMode: "contain", marginTop: 8 },
  Tela_Principal_Curiosidades: { fontSize: 26, color: "black", marginBottom: 6 },
  Tela_Principal_Botoes: { width: 160, paddingVertical: 10, marginTop: 12, borderWidth: 2, borderColor: "darkred", borderRadius: 25, alignItems: "center", justifyContent: "center" },
  Tela_Principal_TextoBotao: { fontSize: 18, color: "black" },
  Tela_Principal_Rodape: { flexDirection: "row", justifyContent: "space-between", backgroundColor: "white", borderTopWidth: 2, borderTopColor: "lightgray", borderBottomLeftRadius: 18, borderBottomRightRadius: 18, paddingVertical: 12, paddingHorizontal: 18, alignSelf: "stretch" },

  Tela_fundo: { flex: 1, backgroundColor: "darkred", padding: 8 },
  Tela_Cab: { flexDirection: "row", alignItems: "center", justifyContent: "flex-start", backgroundColor: "white", borderTopLeftRadius: 16, borderTopRightRadius: 16, paddingVertical: 14, paddingHorizontal: 12 },
  Tela_Cab_Imagem: { width: 80, height: 70, resizeMode: "contain", marginRight: 12 },
  Tela_Cab_Texto: { alignItems: "flex-start" },
  Tela_Cab_SubTitulo: { fontSize: 14, color: "darkred", textTransform: "uppercase", marginBottom: 4 },
  Tela_Cab_Titulo: { fontSize: 34, color: "black" },
  Tela_Corpo: { flex: 1, backgroundColor: "white", borderTopWidth: 1, borderTopColor: "gray", paddingHorizontal: 16, paddingVertical: 14 },
  Tela_SubTitulo: { fontSize: 20, color: "darkred", marginTop: 8, marginBottom: 8 },
  Tela_Texto: { fontSize: 16, color: "black", textAlign: "justify", lineHeight: 24, marginBottom: 10 },
  Tela_ImagemCorpo: { width: 100, height: 80, resizeMode: "cover", marginBottom: 8 },
  Tela_LinhaCuriosidade: { flexDirection: "row", alignItems: "center", gap: 12, marginTop: 6 },
  Tela_Rodape: { backgroundColor: "white", borderBottomLeftRadius: 16, borderBottomRightRadius: 16, paddingVertical: 10, paddingHorizontal: 16, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  Tela_TextoRodape: { fontSize: 14, color: "black" }
});
