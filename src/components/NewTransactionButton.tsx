// src/components/NewTransactionButton.tsx
import { Button } from "@mui/material";

type Props = {
  onClick?: () => void;
};

const NewTransactionButton = ({ onClick }: Props) => (
  <Button variant="contained" color="primary" onClick={onClick}>
    ＋ 新規登録
  </Button>
);

export default NewTransactionButton;
