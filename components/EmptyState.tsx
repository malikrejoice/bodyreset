import { Text } from 'react-native'; import { Card } from './Card'; import { colors } from '@/constants/theme';
export function EmptyState({title,body}:{title:string;body:string}){return <Card><Text style={{fontSize:18,fontWeight:'700',color:colors.ink}}>{title}</Text><Text style={{marginTop:8,color:colors.muted,lineHeight:22}}>{body}</Text></Card>}
