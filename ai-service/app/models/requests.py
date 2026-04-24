from pydantic import BaseModel, Field, HttpUrl


class ExtractSingleRequest(BaseModel):
    image_url: HttpUrl
    enforce_single_face: bool = True


class BatchItem(BaseModel):
    image_url: HttpUrl
    enforce_single_face: bool = False


class ExtractBatchRequest(BaseModel):
    items: list[BatchItem] = Field(min_length=1, max_length=200)
