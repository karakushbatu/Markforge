from pathlib import Path


TEXT_LIKE_EXTENSIONS = {".md", ".txt", ".html", ".csv", ".json", ".xml"}


class MarkItDownUnavailableError(RuntimeError):
    pass


class MarkItDownConversionError(RuntimeError):
    pass


class MarkItDownService:
    def __init__(self) -> None:
        try:
            from markitdown import MarkItDown
        except ImportError as exc:
            raise MarkItDownUnavailableError(
                "MarkItDown is not installed or could not be imported."
            ) from exc

        self._client = MarkItDown()

    def convert(self, file_path: Path) -> str:
        if file_path.suffix.lower() in TEXT_LIKE_EXTENSIONS:
            try:
                return file_path.read_text(encoding="utf-8")
            except UnicodeDecodeError:
                try:
                    return file_path.read_text(encoding="utf-8-sig")
                except UnicodeDecodeError as exc:
                    raise MarkItDownConversionError(
                        "The uploaded text file could not be decoded as UTF-8."
                    ) from exc
            except OSError as exc:
                raise MarkItDownConversionError(
                    "The uploaded text file could not be read."
                ) from exc

        try:
            result = self._client.convert(str(file_path))
        except Exception as exc:
            raise MarkItDownConversionError(
                "MarkItDown could not convert the uploaded file."
            ) from exc

        text_content = getattr(result, "text_content", None)
        if not isinstance(text_content, str) or not text_content.strip():
            raise MarkItDownConversionError(
                "MarkItDown returned an empty response for the uploaded file."
            )

        return text_content
