import strawberry

from beletechno_server.graphql.mutation_schema import Mutation
from beletechno_server.graphql.query_schema import Query

schema = strawberry.Schema(query=Query, mutation=Mutation)
