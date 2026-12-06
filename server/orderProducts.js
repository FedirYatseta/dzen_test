import {
  GraphQLInt,
  GraphQLList,
  GraphQLNonNull,
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLString,
  graphql,
} from 'graphql'
import { listProducts } from './catalog.js'

const orderProductType = new GraphQLObjectType({
  name: 'OrderProduct',
  fields: {
    title: { type: new GraphQLNonNull(GraphQLString) },
    serialNumber: { type: new GraphQLNonNull(GraphQLInt) },
    isNew: { type: new GraphQLNonNull(GraphQLInt) },
  },
})

const schema = new GraphQLSchema({
  query: new GraphQLObjectType({
    name: 'Query',
    fields: {
      orderProducts: {
        type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(orderProductType))),
        args: {
          orderId: { type: new GraphQLNonNull(GraphQLInt) },
        },
        resolve: (_source, { orderId }) =>
          listProducts().filter((product) => product.order === orderId),
      },
    },
  }),
})

export const executeOrderProducts = (source, variableValues) =>
  graphql({ schema, source, variableValues })
