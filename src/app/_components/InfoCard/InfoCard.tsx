import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";

type InfoCardProps = {
  name: string;
  image: string;
};

export default function InfoCard({ name, image }: InfoCardProps) {
  return (
    <>
      
          <Card
            className="gap-2 border-gray-200 hover:border-emerald-600 hover:shadow-lg hover:shadow-emerald-200
    transition-all duration-300 transform hover:scale-105
    rounded-xl "
          >
            <CardHeader>
              <CardTitle className="w-full">
                <Image
                  src={image}
                  alt={name}
                  width={500}
                  height={500}
                  className="object-contain h-72 w-full"
                />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-semibold line-clamp-1">{name}</p>
            </CardContent>
          </Card>
       
    </>
  );
}
