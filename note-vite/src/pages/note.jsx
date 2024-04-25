import Note from "@/Note";
import { useParams } from "react-router-dom";
import { useQuery, gql } from "@apollo/client";

const GET_NOTE = gql`
  query Note($noteId: ID!) {
    note(id: $noteId) {
      id
      content
      author {
        username
        id
        email
        avatar
      }
      updatedAt
      createdAt
      favoritedCount
    }
  }
`;

const NotePage = (props) => {
  const { id: noteId } = useParams();
  const { loading, error, data } = useQuery(GET_NOTE, {
    variables: { noteId },
  });
  if (loading) return <p> Loading ...</p>;
  if (error) return <p>Error! Note not found</p>;
  return <Note note={data.note} />;
};

export default NotePage;
