import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Button, Alert, Text, View, TouchableOpacity, ScrollView, showAlert } from 'react-native';
import VLButton from './src/components/VI.Button';

export default function App() {//o default exporta automaticamente, por padrão, a função App, que é o componente principal do aplicativo
  function digaOla() {
    console.log("Olá, mundo!");
  }//posso fazer o que eu quiser fora do return 

  return (//liguagem jsx(n aceita js puro)
    <>
      <View style={styles.container}> //aponta para o container
        <Text style={styles.text}>Open up App.js to start working on your app!</Text>
          <StatusBar style="light" />
          <ScrollView horizontal={true}>
            <VLButton
              title={"Clique aqui"}
              action={showAlert}
              customStyle={{ backgroundColor: "#8f1eb8ff" }}
            />
            <VLButton title={"Entrar"} action={showAlert} />
            <VLButton
              title={"Clique aqui"}
              action={showAlert}
              customStyle={{ backgroundColor: "#8f1eb8ff" }}
            />
            <VLButton title={"Entrar"} action={showAlert} />
            <VLButton
              title={"Clique aqui"}
              action={showAlert}
              customStyle={{ backgroundColor: "#8f1eb8ff" }}
            />
            <VLButton title={"Entrar"} action={showAlert} />
            <VLButton
              title={"Clique aqui"}
              action={showAlert}
              customStyle={{ backgroundColor: "#8f1eb8ff" }}
            />
            <VLButton title={"Entrar"} action={showAlert} />
            <VLButton
              title={"Clique aqui"}
              action={showAlert}
              customStyle={{ backgroundColor: "#8f1eb8ff" }}
            />
            <VLButton title={"Entrar"} action={showAlert} />
            <VLButton
              title={"Clique aqui"}
              action={showAlert}
              customStyle={{ backgroundColor: "#8f1eb8ff" }}
            />
            <VLButton title={"Entrar"} action={showAlert} />
          </ScrollView>
            <Button 
              title="Clique aqui"
              color="primary" 
              onPress={() => Alert.alert("Título", "Mensagem",
                [
                  {
                    text: "Cancelar",//botões dentro do alert
                    onPress: () => console.log("Cancel Pressed"),
                    style: "cancel"
                  },
                  { 
                    text: "OK", onPress: () => console.log("OK Pressed")
                  }
                ]
              )}>teste
            </Button>
            

              <VLButton 
                title="Tome no cu" 
                action={() => Alert.alert("Título", "Mensagem")}
                CustomStyle={{backgroundColor: 'red'}}
              />
            
            <TouchableOpacity 
              onPress={digaOla}
             style={styles.button}> 
              <Text style={styles.buttonText}>
                Diga Olá
              </Text>
            </TouchableOpacity> 
      </View>
    </>
    //Touchable Opacity precisa de modificação
    //view é a div do html
    //fragmento do react, usado para envolver múltiplos elementos sem adicionar um nó extra ao DOM
    //recomendado pq n renderiza nada a mais, diferente de uma view, que renderiza um elemento a mais, o fragmento é só um agrupamento lógico, sem impacto visual ou estrutural no layout do aplicativo
);
}

const styles = StyleSheet.create({//usado para criar um objeto de estilização
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#8d1313',
    justifyContent: 'center',
    gap: 20,
  },
  text: {
    fontSize:30,
  }, //não é css é um objeto de estilização do react native 
    button: {
      width: 300,
      height: 50,
      backgroundColor: 'blue',
      borderRadius: 10,
      alignItems: 'center',
      justifyContent: 'center',
    },
    buttonText: {
      color:'white',
      fontSize: 18,
      fontWeight: 'bold',
    }
    
    }
);
