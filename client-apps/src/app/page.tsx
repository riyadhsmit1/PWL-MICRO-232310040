const [books, setBooks] =
  useState<Book[]>([]);

const [loading, setLoading] =
  useState(true);

const [userName, setUserName] =
  useState("User");

useEffect(() => {

  try {

    const user =
      localStorage.getItem("user");

    if (user) {

      const parsed =
        JSON.parse(user);

      setUserName(
        parsed?.name || "User"
      );

    }

  } catch (error) {

    console.error(
      "LocalStorage error:",
      error
    );

    localStorage.removeItem(
      "user"
    );

    localStorage.removeItem(
      "accessToken"
    );

  }

  fetchBooks();

}, []);