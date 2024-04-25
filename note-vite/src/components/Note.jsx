import RMK from "react-markdown";
import styled from "styled-components";
import { format } from "date-fns";

const StyledNote = styled.article`
  max-width: 800px;
  margin: 0 auto;
`;

const MetaData = styled.div`
  @media (min-width: 500px) {
    display: flex;
    align-items: top;
  }
`;

const MetaInfo = styled.div`
  padding-left: 1em;
`;

const UserAction = styled.div`
  margin-left: auto;
`;

const Note = ({ note }) => {
  return (
    <StyledNote key={note.id}>
      <MetaData>
        <MetaInfo>
          <img
            src={note.author.avatar}
            alt={note.author.username}
            width="50px"
            height="50px"
          />
        </MetaInfo>
        <MetaInfo>
          {note.author.username} {format(note.createdAt, "MMM Do yyyy")}
        </MetaInfo>
        <UserAction>
          <em>favorites:</em> {note.favoriteCount}
        </UserAction>
      </MetaData>

      <RMK>{note.content}</RMK>
    </StyledNote>
  );
};

export default Note;
