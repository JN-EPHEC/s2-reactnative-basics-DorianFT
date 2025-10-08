import React from "react";
import ProfileCard from "@/components/ProfileCard";
import { ScrollView, StyleSheet, View, Text } from "react-native";
import TodoItem from "@/components/TodoItem";

const USERS_DATA = [
  { id: "1", nom: "Alice Martin", email: "alice.martin@email.com" },
  { id: "2", nom: "Benjamin Dubois", email: "ben.dubois@email.com" },
  { id: "3", nom: "Chloé Garcia", email: "chloe.g@email.com" },
  { id: "4", nom: "David Petit", email: "david.petit@email.com" },
  { id: "5", nom: "Émilie Rousseau", email: "emilie.rousseau@email.com" },
];

const TODOS = [
  "Faire le devoir semaine 3",
  "Faire un BackLog",
  "Dévelloper des idées",
];

export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <ProfileCard
        name="Alice"
        jobTitle="React Native Developer"
        imageUrl="https://picsum.photos/200/300"
      />

      <ProfileCard
        name="Dorian"
        jobTitle="Salut c'est Dorian de l'EPHEC"
        imageUrl="https://picsum.photos/200/300"
      />

      <View style={{ width: "100%", paddingHorizontal: 16, marginTop: 20 }}>
        <Text style={styles.title}>Todo List</Text>

        {TODOS.map((todo, index) => (
          <TodoItem key={index.toString()} text={todo} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#f5f5f5",
    alignItems: "center", // centre le contenu horizontalement
    paddingVertical: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "left",
    marginBottom: 12,
  },
  item: {
    backgroundColor: "#ffffff",
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  nom: {
    fontSize: 18,
    fontWeight: "bold",
  },
  email: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
  },
});