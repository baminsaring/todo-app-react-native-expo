import { Text, FlatList, StyleSheet } from "react-native";
import { Item } from "./Item";

type Props = {
    data: any[];
    onEdit: (taskId: string, data: string) => void;
    onDelete: (taskId: string) => void;
}

export function ItemsList({ data, onEdit, onDelete }: Props) {
    return(
        <FlatList 
            style={styles.container}
            data={data}
            keyExtractor={ item => item.id }
            renderItem={({ item }) =>
                <Item task={item} onEdit={onEdit} onDelete={onDelete}/>
            }
        />
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: "100%"
    }
})